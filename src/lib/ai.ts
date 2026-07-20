import Anthropic from "@anthropic-ai/sdk";
import { getPrisma } from "./db";
import { logger } from "./logger";

let _client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");
    _client = new Anthropic({ apiKey });
  }
  return _client;
}

export type AiModel =
  | "claude-sonnet-5"
  | "claude-haiku-4-5-20251001"
  | "claude-opus-4-8"
  | "claude-fable-5";

export interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AiOptions {
  model?: AiModel;
  maxTokens?: number;
  temperature?: number;
  systemPrompt?: string;
}

const DEFAULT_MODEL: AiModel = "claude-sonnet-5";
const DEFAULT_MAX_TOKENS = 2048;

// ─── Helpers to load settings from DB ─────────────────────────
async function getAiSettings(): Promise<Record<string, string>> {
  try {
    const prisma = getPrisma();
    const rows = await prisma.setting.findMany({
      where: { key: { startsWith: "ai_" } },
    });
    return Object.fromEntries(
      rows.map((r) => [r.key, typeof r.value === "string" ? r.value : String(r.value)])
    );
  } catch {
    return {};
  }
}

export async function getAiModel(type: "chatbot" | "content" = "chatbot"): Promise<AiModel> {
  const settings = await getAiSettings();
  const key = type === "chatbot" ? "ai_chatbot_model" : "ai_content_model";
  return (settings[key] as AiModel) || DEFAULT_MODEL;
}

// ─── Text generation (non-streaming) ─────────────────────────
export async function generateText(
  messages: AiMessage[],
  options: AiOptions = {}
): Promise<{ text: string; inputTokens: number; outputTokens: number }> {
  const client = getClient();
  const model = options.model ?? DEFAULT_MODEL;

  const response = await client.messages.create({
    model,
    max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
    system: options.systemPrompt,
    messages,
  });

  const text = response.content
    .filter((b) => b.type === "text")
    .map((b) => (b as { type: "text"; text: string }).text)
    .join("");

  logger.info("ai.generate", {
    metadata: {
      model,
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
    },
  });

  return {
    text,
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  };
}

// ─── Streaming (returns SSE-compatible ReadableStream) ────────
export function streamText(
  messages: AiMessage[],
  options: AiOptions = {}
): ReadableStream {
  const client = getClient();
  const model = options.model ?? DEFAULT_MODEL;
  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        const stream = await client.messages.stream({
          model,
          max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
          system: options.systemPrompt,
          messages,
        });

        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            const data = JSON.stringify({ type: "text", text: event.delta.text });
            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          }

          if (event.type === "message_delta") {
            const data = JSON.stringify({
              type: "done",
              inputTokens: (stream as { inputTokens?: number }).inputTokens,
              outputTokens: event.usage?.output_tokens,
            });
            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          }
        }

        controller.close();
      } catch (err) {
        const msg = err instanceof Error ? err.message : "AI stream error";
        const data = JSON.stringify({ type: "error", error: msg });
        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        controller.close();
      }
    },
  });
}

// ─── Conversation persistence ─────────────────────────────────
export async function saveConversation(opts: {
  conversationId?: string;
  title?: string;
  type: string;
  userId?: string;
  userMessage: string;
  assistantMessage: string;
  model?: string;
  tokens?: { input: number; output: number };
}): Promise<string> {
  try {
    const prisma = getPrisma();

    const conversation = opts.conversationId
      ? await prisma.aiConversation.update({
          where: { id: opts.conversationId },
          data: { updatedAt: new Date() },
        })
      : await prisma.aiConversation.create({
          data: {
            title: opts.title ?? opts.userMessage.slice(0, 60),
            type: opts.type,
            userId: opts.userId,
          },
        });

    await prisma.aiMessage.createMany({
      data: [
        {
          conversationId: conversation.id,
          role: "user",
          content: opts.userMessage,
        },
        {
          conversationId: conversation.id,
          role: "assistant",
          content: opts.assistantMessage,
          model: opts.model,
          tokens: opts.tokens ? opts.tokens.input + opts.tokens.output : undefined,
        },
      ],
    });

    return conversation.id;
  } catch {
    return opts.conversationId ?? "";
  }
}

export { getAiSettings };

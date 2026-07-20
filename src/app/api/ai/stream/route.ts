import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { streamText } from "@/lib/ai";
import { getSystemPrompt, PromptType } from "@/lib/ai-prompts";
import { handleApiError, ForbiddenError } from "@/lib/errors";
import { checkRateLimit } from "@/lib/rate-limit";
import { z } from "zod";

const StreamSchema = z.object({
  type: z.enum(["chat", "marketing", "content", "blog", "seo", "quote", "analyzer"]),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() })).min(1),
  model: z.enum(["claude-sonnet-5", "claude-haiku-4-5-20251001", "claude-opus-4-8", "claude-fable-5"]).optional(),
  maxTokens: z.number().int().min(100).max(8192).optional(),
  systemPrompt: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    await checkRateLimit(req, "api");

    const body = await req.json();
    const { type, messages, model, maxTokens, systemPrompt } = StreamSchema.parse(body);

    const sysPrompt = getSystemPrompt(type as PromptType, systemPrompt);
    const readable = streamText(messages, {
      model: model ?? "claude-sonnet-5",
      maxTokens: maxTokens ?? 4096,
      systemPrompt: sysPrompt,
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}

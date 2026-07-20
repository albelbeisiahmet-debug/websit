import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { streamText, generateText, saveConversation, getAiModel } from "@/lib/ai";
import { getSystemPrompt } from "@/lib/ai-prompts";
import { handleApiError, ForbiddenError } from "@/lib/errors";
import { checkRateLimit } from "@/lib/rate-limit";
import { z } from "zod";

const ChatSchema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() })).min(1),
  conversationId: z.string().optional(),
  stream: z.boolean().default(true),
  systemPrompt: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    await checkRateLimit(req, "api");

    const body = await req.json();
    const { messages, conversationId, stream, systemPrompt } = ChatSchema.parse(body);

    const model = await getAiModel("chatbot");
    const sysPrompt = getSystemPrompt("chat", systemPrompt);
    const lastUserMessage = messages.filter((m) => m.role === "user").at(-1)?.content ?? "";

    if (stream) {
      let fullText = "";
      const readable = streamText(messages, { model, systemPrompt: sysPrompt });

      // Intercept to collect full text for persistence
      const [forClient, forSave] = readable.tee();

      // Save conversation after streaming (non-blocking)
      (async () => {
        const reader = forSave.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          for (const line of chunk.split("\n")) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.type === "text") fullText += data.text;
                if (data.type === "done" && fullText) {
                  await saveConversation({
                    conversationId,
                    type: "chat",
                    userId: session.user.id,
                    userMessage: lastUserMessage,
                    assistantMessage: fullText,
                    model,
                  });
                }
              } catch { /* ignore parse errors */ }
            }
          }
        }
      })();

      return new Response(forClient, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
          "X-Accel-Buffering": "no",
        },
      });
    }

    // Non-streaming fallback
    const result = await generateText(messages, { model, systemPrompt: sysPrompt });
    const convId = await saveConversation({
      conversationId,
      type: "chat",
      userId: session.user.id,
      userMessage: lastUserMessage,
      assistantMessage: result.text,
      model,
      tokens: { input: result.inputTokens, output: result.outputTokens },
    });

    return NextResponse.json({ text: result.text, conversationId: convId });
  } catch (err) {
    return handleApiError(err);
  }
}

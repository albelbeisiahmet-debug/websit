import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { generateText } from "@/lib/ai";
import { getSystemPrompt } from "@/lib/ai-prompts";
import { handleApiError, ForbiddenError } from "@/lib/errors";
import { z } from "zod";

const QuoteSchema = z.object({
  projectType: z.string().min(1),
  description: z.string().min(10),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  extras: z.array(z.string()).default([]),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = QuoteSchema.parse(body);

    const userMessage = `
Generate a detailed project quote for the following:

**Project Type:** ${data.projectType}
**Description:** ${data.description}
${data.budget ? `**Client Budget:** ${data.budget}` : ""}
${data.timeline ? `**Desired Timeline:** ${data.timeline}` : ""}
${data.extras.length > 0 ? `**Additional Requirements:** ${data.extras.join(", ")}` : ""}

Please provide a comprehensive quote with scope, timeline, pricing tiers, and recommendations.
`.trim();

    const result = await generateText(
      [{ role: "user", content: userMessage }],
      {
        model: "claude-sonnet-5",
        maxTokens: 2000,
        systemPrompt: getSystemPrompt("quote"),
      }
    );

    return NextResponse.json({
      quote: result.text,
      tokens: { input: result.inputTokens, output: result.outputTokens },
    });
  } catch (err) {
    return handleApiError(err);
  }
}

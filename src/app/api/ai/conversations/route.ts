import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const limit = Math.min(50, Number(searchParams.get("limit") ?? "20"));

    const prisma = getPrisma();

    const conversations = await prisma.aiConversation.findMany({
      where: {
        userId: session.user.id,
        ...(type ? { type } : {}),
      },
      orderBy: [{ pinned: "desc" }, { updatedAt: "desc" }],
      take: limit,
      include: {
        messages: {
          take: 1,
          orderBy: { createdAt: "desc" },
          select: { content: true, role: true, createdAt: true },
        },
        _count: { select: { messages: true } },
      },
    });

    return ok({ conversations });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const prisma = getPrisma();

    const conversation = await prisma.aiConversation.create({
      data: {
        title: body.title ?? "New Chat",
        type: body.type ?? "chat",
        userId: session.user.id,
      },
    });

    return created({ conversation });
  } catch (err) {
    return handleApiError(err);
  }
}

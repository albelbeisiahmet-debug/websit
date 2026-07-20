import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { MessageStatusSchema } from "@/lib/validators";
import { handleApiError, ok, noContent, ForbiddenError, NotFoundError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const prisma = getPrisma();

    const message = await prisma.message.findUnique({ where: { id } });
    if (!message) throw new NotFoundError("Message not found");

    if (message.status === "UNREAD") {
      await prisma.message.update({ where: { id }, data: { status: "READ" } });
    }

    return ok({ message: { ...message, status: message.status === "UNREAD" ? "READ" : message.status } });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const body = await req.json();
    const data = MessageStatusSchema.parse(body);
    const prisma = getPrisma();

    const message = await prisma.message.update({
      where: { id },
      data: {
        status: data.status,
        replyNote: data.replyNote,
        ...(data.status === "REPLIED" ? { repliedAt: new Date() } : {}),
      },
    });

    logger.info("message.updated", {
      entityId: id,
      userId: session.user.id,
      metadata: { status: data.status },
    });

    return ok({ message });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const prisma = getPrisma();

    await prisma.message.delete({ where: { id } });

    logger.info("message.deleted", {
      entityId: id,
      userId: session.user.id,
    });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

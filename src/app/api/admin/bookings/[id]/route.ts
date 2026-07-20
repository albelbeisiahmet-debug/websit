import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { BookingStatusSchema } from "@/lib/validators";
import { handleApiError, ok, noContent, ForbiddenError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const body = await req.json();
    const data = BookingStatusSchema.parse(body);
    const prisma = getPrisma();

    const booking = await prisma.booking.update({
      where: { id },
      data: {
        status: data.status,
        notes: data.notes,
      },
    });

    logger.info("booking.updated", {
      entityId: id,
      userId: session.user.id,
      metadata: { status: data.status },
    });

    return ok({ booking });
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

    await prisma.booking.delete({ where: { id } });

    logger.info("booking.deleted", {
      entityId: id,
      userId: session.user.id,
    });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

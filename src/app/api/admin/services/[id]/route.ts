import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { ServiceUpdateSchema } from "@/lib/validators";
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
    const data = ServiceUpdateSchema.parse(body);
    const prisma = getPrisma();

    const service = await prisma.service.update({
      where: { id },
      data: data as Parameters<typeof prisma.service.update>[0]["data"],
    });

    logger.info("service.updated", { entityId: id, userId: session.user.id });

    return ok({ service });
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
    await prisma.service.delete({ where: { id } });

    logger.info("service.deleted", { entityId: id, userId: session.user.id });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { ProjectUpdateSchema } from "@/lib/validators";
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
    const data = ProjectUpdateSchema.parse(body);
    const prisma = getPrisma();

    const project = await prisma.project.update({
      where: { id },
      data: data as Parameters<typeof prisma.project.update>[0]["data"],
    });

    logger.info("project.updated", { entityId: id, userId: session.user.id });

    return ok({ project });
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
    await prisma.project.delete({ where: { id } });

    logger.info("project.deleted", { entityId: id, userId: session.user.id });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

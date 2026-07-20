import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, noContent, ForbiddenError } from "@/lib/errors";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const body = await req.json();
    const { projectId: _, ...updateData } = body;
    const prisma = getPrisma();

    const caseStudy = await prisma.caseStudy.update({
      where: { id },
      data: updateData,
      include: { project: { select: { id: true, slug: true, title: true } } },
    });

    return ok({ caseStudy });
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
    await prisma.caseStudy.delete({ where: { id } });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

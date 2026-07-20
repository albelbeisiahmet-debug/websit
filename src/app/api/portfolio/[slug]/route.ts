import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, NotFoundError } from "@/lib/errors";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const prisma = getPrisma();

    const project = await prisma.project.findFirst({
      where: {
        slug,
        status: { in: ["COMPLETED", "FEATURED"] },
      },
      include: {
        service: { select: { id: true, title: true, slug: true } },
        caseStudy: true,
      },
    });

    if (!project) throw new NotFoundError("Project not found");

    return ok({ project });
  } catch (err) {
    return handleApiError(err);
  }
}

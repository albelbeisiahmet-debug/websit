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

    const caseStudy = await prisma.caseStudy.findFirst({
      where: {
        project: { slug },
      },
      include: {
        project: {
          include: {
            service: { select: { id: true, title: true, slug: true } },
          },
        },
      },
    });

    if (!caseStudy) throw new NotFoundError("Case study not found");

    return ok({ caseStudy });
  } catch (err) {
    return handleApiError(err);
  }
}

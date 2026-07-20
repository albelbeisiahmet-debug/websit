import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { CaseStudySchema } from "@/lib/validators";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const prisma = getPrisma();

    const [caseStudies, total] = await prisma.$transaction([
      prisma.caseStudy.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          project: { select: { id: true, slug: true, title: true, status: true } },
        },
      }),
      prisma.caseStudy.count(),
    ]);

    return ok({ caseStudies, total });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = CaseStudySchema.parse(body);
    const prisma = getPrisma();

    const caseStudy = await prisma.caseStudy.create({
      data: {
        projectId: data.projectId,
        title: data.title ?? {},
        challenge: data.challenge ?? {},
        solution: data.solution ?? {},
        results: data.results ?? {},
        metrics: data.metrics ?? [],
        images: data.images,
      },
      include: { project: { select: { id: true, slug: true, title: true } } },
    });

    return created({ caseStudy });
  } catch (err) {
    return handleApiError(err);
  }
}

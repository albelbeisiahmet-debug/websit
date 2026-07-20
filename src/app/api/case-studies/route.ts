import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(_req: NextRequest) {
  try {
    const prisma = getPrisma();

    const caseStudies = await prisma.caseStudy.findMany({
      include: {
        project: {
          select: {
            id: true,
            title: true,
            slug: true,
            coverImage: true,
            tags: true,
            client: true,
            year: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return ok({ caseStudies });
  } catch (err) {
    return handleApiError(err);
  }
}

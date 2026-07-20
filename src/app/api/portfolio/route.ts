import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const featured = searchParams.get("featured") === "true";
    const tag = searchParams.get("tag");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? "12")));
    const skip = (page - 1) * limit;

    const prisma = getPrisma();

    const where = {
      status: featured ? ("FEATURED" as const) : { in: ["COMPLETED", "FEATURED"] as const[] },
      ...(tag ? { tags: { has: tag } } : {}),
    };

    const [projects, total] = await prisma.$transaction([
      prisma.project.findMany({
        where,
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          coverImage: true,
          tags: true,
          status: true,
          client: true,
          year: true,
          featured: true,
          url: true,
        },
      }),
      prisma.project.count({ where }),
    ]);

    return ok({ projects, total, page, limit, pages: Math.ceil(total / limit) });
  } catch (err) {
    return handleApiError(err);
  }
}

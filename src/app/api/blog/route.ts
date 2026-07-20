import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const featured = searchParams.get("featured") === "true";
    const tag = searchParams.get("tag");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? "10")));
    const skip = (page - 1) * limit;

    const prisma = getPrisma();

    const where = {
      status: "PUBLISHED" as const,
      ...(featured ? { featured: true } : {}),
      ...(tag ? { tags: { has: tag } } : {}),
    };

    const [posts, total] = await prisma.$transaction([
      prisma.blogPost.findMany({
        where,
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          coverImage: true,
          tags: true,
          featured: true,
          readTime: true,
          authorName: true,
          authorImage: true,
          publishedAt: true,
          createdAt: true,
        },
      }),
      prisma.blogPost.count({ where }),
    ]);

    return ok({ posts, total, page, limit, pages: Math.ceil(total / limit) });
  } catch (err) {
    return handleApiError(err);
  }
}

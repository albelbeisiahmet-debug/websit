import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { BlogPostSchema } from "@/lib/validators";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") as "DRAFT" | "PUBLISHED" | "ARCHIVED" | null;
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? "50")));
    const skip = (page - 1) * limit;

    const prisma = getPrisma();
    const where = status ? { status } : {};

    const [posts, total] = await prisma.$transaction([
      prisma.blogPost.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
      prisma.blogPost.count({ where }),
    ]);

    return ok({ posts, total, page, limit });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = BlogPostSchema.parse(body);
    const prisma = getPrisma();

    const post = await prisma.blogPost.create({
      data: {
        ...data,
        publishedAt: data.publishedAt ? new Date(data.publishedAt) : null,
      },
    });

    logger.info("blog.created", {
      entityId: post.id,
      userId: session.user.id,
      metadata: { slug: post.slug, status: post.status },
    });

    return created({ post });
  } catch (err) {
    return handleApiError(err);
  }
}

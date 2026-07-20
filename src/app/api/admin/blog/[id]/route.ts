import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { BlogPostUpdateSchema } from "@/lib/validators";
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
    const data = BlogPostUpdateSchema.parse(body);
    const prisma = getPrisma();

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        ...data,
        publishedAt: data.publishedAt != null ? new Date(data.publishedAt) : data.publishedAt,
      },
    });

    logger.info("blog.updated", {
      entityId: id,
      userId: session.user.id,
      metadata: { status: post.status },
    });

    return ok({ post });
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
    await prisma.blogPost.delete({ where: { id } });

    logger.info("blog.deleted", { entityId: id, userId: session.user.id });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

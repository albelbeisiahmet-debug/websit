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

    const post = await prisma.blogPost.findUnique({
      where: { slug, status: "PUBLISHED" },
    });

    if (!post) throw new NotFoundError("Post not found");

    return ok({ post });
  } catch (err) {
    return handleApiError(err);
  }
}

import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const featured = searchParams.get("featured") === "true";

    const prisma = getPrisma();

    const testimonials = await prisma.testimonial.findMany({
      where: featured ? { featured: true } : {},
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      select: {
        id: true,
        name: true,
        company: true,
        role: true,
        avatar: true,
        rating: true,
        content: true,
        featured: true,
      },
    });

    return ok({ testimonials });
  } catch (err) {
    return handleApiError(err);
  }
}

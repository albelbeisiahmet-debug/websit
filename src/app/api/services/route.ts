import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const featured = searchParams.get("featured") === "true";

    const prisma = getPrisma();
    const services = await prisma.service.findMany({
      where: {
        active: true,
        ...(featured ? { featured: true } : {}),
      },
      orderBy: { order: "asc" },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        excerpt: true,
        icon: true,
        featured: true,
        order: true,
      },
    });

    return ok({ services });
  } catch (err) {
    return handleApiError(err);
  }
}

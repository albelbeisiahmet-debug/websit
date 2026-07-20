import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const prisma = getPrisma();

    const faqs = await prisma.fAQ.findMany({
      where: {
        active: true,
        ...(category ? { category } : {}),
      },
      orderBy: [{ category: "asc" }, { order: "asc" }],
      select: {
        id: true,
        question: true,
        answer: true,
        category: true,
        order: true,
      },
    });

    return ok({ faqs });
  } catch (err) {
    return handleApiError(err);
  }
}

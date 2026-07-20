import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { FAQSchema } from "@/lib/validators";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const prisma = getPrisma();
    const [faqs, total] = await prisma.$transaction([
      prisma.fAQ.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] }),
      prisma.fAQ.count(),
    ]);

    return ok({ faqs, total });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = FAQSchema.parse(body);
    const prisma = getPrisma();

    const faq = await prisma.fAQ.create({ data });
    return created({ faq });
  } catch (err) {
    return handleApiError(err);
  }
}

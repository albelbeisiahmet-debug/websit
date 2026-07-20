import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { TestimonialSchema } from "@/lib/validators";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const prisma = getPrisma();
    const [testimonials, total] = await prisma.$transaction([
      prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
      prisma.testimonial.count(),
    ]);

    return ok({ testimonials, total });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = TestimonialSchema.parse(body);
    const prisma = getPrisma();

    const testimonial = await prisma.testimonial.create({ data });
    return created({ testimonial });
  } catch (err) {
    return handleApiError(err);
  }
}

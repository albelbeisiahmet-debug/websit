import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { FAQSchema } from "@/lib/validators";
import { handleApiError, ok, noContent, ForbiddenError } from "@/lib/errors";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const body = await req.json();
    const data = FAQSchema.partial().parse(body);
    const prisma = getPrisma();

    const faq = await prisma.fAQ.update({ where: { id }, data });
    return ok({ faq });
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
    await prisma.fAQ.delete({ where: { id } });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

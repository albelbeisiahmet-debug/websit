import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, noContent, ForbiddenError } from "@/lib/errors";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { id } = await params;
    const { password, emailVerified, accounts, sessions, ...data } = await req.json();
    const prisma = getPrisma();

    const client = await prisma.user.update({
      where: { id },
      data,
      select: {
        id: true, name: true, email: true, phone: true,
        company: true, role: true, active: true, createdAt: true,
      },
    });

    return ok({ client });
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
    await prisma.user.delete({ where: { id } });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

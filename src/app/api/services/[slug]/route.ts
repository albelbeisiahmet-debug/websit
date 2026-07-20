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

    const service = await prisma.service.findUnique({
      where: { slug, active: true },
    });

    if (!service) throw new NotFoundError("Service not found");

    return ok({ service });
  } catch (err) {
    return handleApiError(err);
  }
}

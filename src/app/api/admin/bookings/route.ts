import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, ForbiddenError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? "50")));
    const skip = (page - 1) * limit;

    const prisma = getPrisma();

    const where = status
      ? { status: status as "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED" }
      : {};

    const [bookings, total] = await prisma.$transaction([
      prisma.booking.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: {
          service: { select: { id: true, slug: true, title: true } },
        },
      }),
      prisma.booking.count({ where }),
    ]);

    return ok({ bookings, total, page, limit });
  } catch (err) {
    return handleApiError(err);
  }
}

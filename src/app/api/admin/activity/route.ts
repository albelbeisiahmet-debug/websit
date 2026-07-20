import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, ForbiddenError } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(session.user.role ?? "")) {
      throw new ForbiddenError("Admin access required");
    }

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? "50")));
    const level = searchParams.get("level");
    const entity = searchParams.get("entity");
    const skip = (page - 1) * limit;

    const prisma = getPrisma();

    const where = {
      ...(level ? { level: level as "INFO" | "WARN" | "ERROR" } : {}),
      ...(entity ? { entity } : {}),
    };

    const [logs, total] = await prisma.$transaction([
      prisma.activityLog.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.activityLog.count({ where }),
    ]);

    return ok({ logs, total, page, limit });
  } catch (err) {
    return handleApiError(err);
  }
}

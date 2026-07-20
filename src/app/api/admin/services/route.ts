import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { ServiceSchema } from "@/lib/validators";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? "50")));
    const skip = (page - 1) * limit;

    const prisma = getPrisma();

    const [services, total] = await prisma.$transaction([
      prisma.service.findMany({ orderBy: { order: "asc" }, skip, take: limit }),
      prisma.service.count(),
    ]);

    return ok({ services, total, page, limit });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = ServiceSchema.parse(body);
    const prisma = getPrisma();

    const service = await prisma.service.create({ data: data as Parameters<typeof prisma.service.create>[0]["data"] });

    logger.info("service.created", {
      entityId: service.id,
      userId: session.user.id,
      metadata: { slug: service.slug },
    });

    return created({ service });
  } catch (err) {
    return handleApiError(err);
  }
}

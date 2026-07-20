import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { ProjectSchema } from "@/lib/validators";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";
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
      ? { status: status as "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "FEATURED" }
      : {};

    const [projects, total] = await prisma.$transaction([
      prisma.project.findMany({
        where,
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        skip,
        take: limit,
        include: { service: { select: { id: true, slug: true, title: true } } },
      }),
      prisma.project.count({ where }),
    ]);

    return ok({ projects, total, page, limit });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = ProjectSchema.parse(body);
    const prisma = getPrisma();

    const project = await prisma.project.create({ data });

    logger.info("project.created", {
      entityId: project.id,
      userId: session.user.id,
      metadata: { slug: project.slug },
    });

    return created({ project });
  } catch (err) {
    return handleApiError(err);
  }
}

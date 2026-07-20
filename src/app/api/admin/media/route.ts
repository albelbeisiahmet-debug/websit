import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { MediaSchema } from "@/lib/validators";
import { handleApiError, ok, created, noContent, ForbiddenError, ValidationError } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const folder = searchParams.get("folder");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = 50;
    const skip = (page - 1) * limit;

    const prisma = getPrisma();
    const where = {
      ...(type ? { type } : {}),
      ...(folder ? { folder } : {}),
    };

    const [media, total] = await prisma.$transaction([
      prisma.media.findMany({ where, orderBy: { createdAt: "desc" }, take: limit, skip }),
      prisma.media.count({ where }),
    ]);

    return ok({ media, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = MediaSchema.parse(body);
    const prisma = getPrisma();

    const media = await prisma.media.create({ data });
    return created({ media });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) throw new ValidationError("id is required");

    const prisma = getPrisma();
    await prisma.media.delete({ where: { id } });

    return noContent();
  } catch (err) {
    return handleApiError(err);
  }
}

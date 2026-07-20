import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { z } from "zod";
import { handleApiError, ok, created, ForbiddenError } from "@/lib/errors";

const ClientSchema = z.object({
  name: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  role: z.enum(["USER", "CLIENT", "ADMIN"]).default("CLIENT"),
});

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");

    const prisma = getPrisma();
    const where = role ? { role: role as "USER" | "CLIENT" | "ADMIN" } : {};

    const [clients, total] = await prisma.$transaction([
      prisma.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
        select: {
          id: true, name: true, email: true, phone: true,
          company: true, role: true, active: true, createdAt: true,
          _count: { select: { bookings: true, messages: true } },
        },
      }),
      prisma.user.count({ where }),
    ]);

    return ok({ clients, total });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const data = ClientSchema.parse(body);
    const prisma = getPrisma();

    const client = await prisma.user.create({ data });
    return created({ client });
  } catch (err) {
    return handleApiError(err);
  }
}

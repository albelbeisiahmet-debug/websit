import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { SettingsSchema } from "@/lib/validators";
import { handleApiError, ok, ForbiddenError } from "@/lib/errors";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const prisma = getPrisma();
    const settings = await prisma.setting.findMany({ orderBy: { key: "asc" } });

    return ok({ settings });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const { settings } = SettingsSchema.parse(body);
    const prisma = getPrisma();

    await Promise.all(
      settings.map(({ key, value }) =>
        prisma.setting.upsert({
          where: { key },
          update: { value: value as Record<string, unknown> },
          create: { key, value: value as Record<string, unknown> },
        })
      )
    );

    return ok({ saved: settings.length });
  } catch (err) {
    return handleApiError(err);
  }
}

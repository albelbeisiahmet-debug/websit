import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(_req: NextRequest) {
  try {
    const prisma = getPrisma();

    const setting = await prisma.setting.findUnique({
      where: { key: "pricing_plans" },
    });

    const plans = setting?.value ?? [];

    return ok({ plans });
  } catch (err) {
    return handleApiError(err);
  }
}

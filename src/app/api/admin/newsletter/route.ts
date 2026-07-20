import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok, ForbiddenError } from "@/lib/errors";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const prisma = getPrisma();

    // Primary source: NewsletterSubscriber table
    try {
      const [subscribers, total] = await prisma.$transaction([
        prisma.newsletterSubscriber.findMany({
          orderBy: { createdAt: "desc" },
          select: {
            id: true, email: true, name: true, source: true,
            active: true, confirmedAt: true, unsubscribedAt: true, createdAt: true,
          },
        }),
        prisma.newsletterSubscriber.count(),
      ]);
      return ok({ subscribers, total });
    } catch {
      // Fallback to setting-based list
      const setting = await prisma.setting.findUnique({ where: { key: "newsletter_subscribers" } });
      const subscribers = (setting?.value as unknown[]) ?? [];
      return ok({ subscribers, total: subscribers.length });
    }
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const body = await req.json();
    const prisma = getPrisma();

    if (body.action === "delete" && body.id) {
      await prisma.newsletterSubscriber.delete({ where: { id: body.id } });
      return ok({ deleted: true });
    }

    if (body.action === "toggle" && body.id) {
      const sub = await prisma.newsletterSubscriber.findUnique({ where: { id: body.id } });
      if (sub) {
        await prisma.newsletterSubscriber.update({
          where: { id: body.id },
          data: {
            active: !sub.active,
            ...(sub.active ? { unsubscribedAt: new Date() } : { unsubscribedAt: null }),
          },
        });
      }
      return ok({ toggled: true });
    }

    return ok({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}

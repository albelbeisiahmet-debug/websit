import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { NewsletterSubscribeSchema } from "@/lib/validators";
import { handleApiError, ok } from "@/lib/errors";
import { checkRateLimit } from "@/lib/rate-limit";
import { generateToken, checkHoneypot } from "@/lib/security";
import { sendNewsletterWelcome } from "@/lib/email";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  try {
    await checkRateLimit(req, "newsletter");

    const body = await req.json();

    if (checkHoneypot(body)) {
      return ok({ subscribed: true });
    }

    const data = NewsletterSubscribeSchema.parse(body);
    const prisma = getPrisma();

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      if (existing.unsubscribedAt) {
        await prisma.newsletterSubscriber.update({
          where: { email: data.email },
          data: { unsubscribedAt: null, active: true, confirmedAt: new Date() },
        });
        return ok({ subscribed: true, resubscribed: true });
      }
      return ok({ subscribed: true, alreadySubscribed: true });
    }

    const token = generateToken(24);
    const subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email: data.email,
        name: data.name,
        source: data.source ?? "website",
        token,
        active: true,
        confirmedAt: new Date(),
      },
    });

    logger.info("newsletter.subscribed", {
      entityId: subscriber.id,
      metadata: { email: data.email },
    });

    sendNewsletterWelcome({
      email: data.email,
      name: data.name,
      unsubscribeToken: token,
    }).catch(() => {});

    return ok({ subscribed: true });
  } catch (err) {
    return handleApiError(err);
  }
}

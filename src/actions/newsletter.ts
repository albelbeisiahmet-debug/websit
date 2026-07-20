"use server";

import { NewsletterSubscribeSchema } from "@/lib/validators";
import { getPrisma } from "@/lib/db";
import { generateToken } from "@/lib/security";
import { sendNewsletterWelcome } from "@/lib/email";
import { logger } from "@/lib/logger";

export type NewsletterState = {
  success: boolean;
  error?: string;
  alreadySubscribed?: boolean;
};

export async function subscribeNewsletter(
  _prevState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  const raw = {
    email: formData.get("email") as string,
    name: (formData.get("name") as string) || undefined,
    source: (formData.get("source") as string) || "website",
  };

  const parsed = NewsletterSubscribeSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: "Please provide a valid email address." };
  }

  const data = parsed.data;

  try {
    const prisma = getPrisma();
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email: data.email },
    });

    if (existing?.active) {
      return { success: true, alreadySubscribed: true };
    }

    if (existing?.unsubscribedAt) {
      await prisma.newsletterSubscriber.update({
        where: { email: data.email },
        data: { active: true, unsubscribedAt: null, confirmedAt: new Date() },
      });
      return { success: true };
    }

    const token = generateToken(24);
    const subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email: data.email,
        name: data.name,
        source: data.source,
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

    return { success: true };
  } catch {
    return { success: false, error: "Failed to subscribe. Please try again." };
  }
}

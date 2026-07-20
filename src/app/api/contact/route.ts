import { NextRequest, NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { ContactSchema } from "@/lib/validators";
import { handleApiError, ok } from "@/lib/errors";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, getUserAgent, checkHoneypot } from "@/lib/security";
import { sendContactConfirmation, sendContactNotification } from "@/lib/email";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  try {
    await checkRateLimit(req, "contact");

    const body = await req.json();

    // Honeypot bot check
    if (checkHoneypot(body)) {
      return ok({ submitted: true }); // Silently accept bot submissions
    }

    const data = ContactSchema.parse(body);
    const ip = getClientIp(req);
    const userAgent = getUserAgent(req);

    const prisma = getPrisma();
    const message = await prisma.message.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      },
    });

    logger.info("contact.submitted", {
      entityId: message.id,
      ip,
      userAgent,
      metadata: { name: data.name, email: data.email },
    });

    // Send emails (non-blocking)
    Promise.all([
      sendContactConfirmation(data),
      sendContactNotification({ ...data, phone: data.phone }),
    ]).catch(() => {});

    return ok({ id: message.id });
  } catch (err) {
    return handleApiError(err);
  }
}

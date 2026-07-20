import { Resend } from "resend";
import { logger } from "./logger";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.FROM_EMAIL ?? "noreply@targetagency.com.tr";
const FROM_NAME = process.env.FROM_NAME ?? "Target Agency";
const ADMIN_EMAIL = process.env.ADMIN_NOTIFY_EMAIL ?? process.env.ADMIN_EMAIL ?? "info@targetagency.com.tr";

export interface EmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  cc?: string[];
}

export async function sendEmail(payload: EmailPayload): Promise<{ id?: string; error?: string }> {
  if (!process.env.RESEND_API_KEY) {
    logger.warn("email.skipped", { metadata: { reason: "RESEND_API_KEY not set", subject: payload.subject } });
    return { id: "dev-skipped" };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: `${FROM_NAME} <${FROM_EMAIL}>`,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
      reply_to: payload.replyTo,
      cc: payload.cc,
    });

    if (error) {
      logger.error("email.failed", { metadata: { error: error.message, subject: payload.subject } });
      return { error: error.message };
    }

    logger.info("email.sent", { metadata: { id: data?.id, subject: payload.subject } });
    return { id: data?.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    logger.error("email.exception", { metadata: { error: message } });
    return { error: message };
  }
}

// ─── Convenience senders ──────────────────────

export async function sendContactConfirmation(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  const { contactConfirmationTemplate } = await import("./email-templates");
  return sendEmail({
    to: data.email,
    subject: "We received your message — Target Agency",
    html: contactConfirmationTemplate(data),
    replyTo: ADMIN_EMAIL,
  });
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const { contactNotificationTemplate } = await import("./email-templates");
  return sendEmail({
    to: ADMIN_EMAIL,
    subject: `New contact: ${data.subject ?? data.name} — Target Agency`,
    html: contactNotificationTemplate(data),
    replyTo: data.email,
  });
}

export async function sendBookingConfirmation(data: {
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  service?: string;
}) {
  const { bookingConfirmationTemplate } = await import("./email-templates");
  return sendEmail({
    to: data.email,
    subject: "Booking confirmed — Target Agency",
    html: bookingConfirmationTemplate(data),
    replyTo: ADMIN_EMAIL,
  });
}

export async function sendBookingNotification(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  date: string;
  timeSlot: string;
  service?: string;
  message?: string;
}) {
  const { bookingNotificationTemplate } = await import("./email-templates");
  return sendEmail({
    to: ADMIN_EMAIL,
    subject: `New booking: ${data.name} on ${data.date}`,
    html: bookingNotificationTemplate(data),
    replyTo: data.email,
  });
}

export async function sendNewsletterWelcome(data: {
  email: string;
  name?: string;
  unsubscribeToken: string;
}) {
  const { newsletterWelcomeTemplate } = await import("./email-templates");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://targetagency.com.tr";
  return sendEmail({
    to: data.email,
    subject: "Welcome to Target Agency newsletter",
    html: newsletterWelcomeTemplate({
      ...data,
      unsubscribeUrl: `${siteUrl}/api/newsletter/unsubscribe?token=${data.unsubscribeToken}`,
    }),
  });
}

import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { BookingSchema } from "@/lib/validators";
import { handleApiError, ok, ConflictError } from "@/lib/errors";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, getUserAgent, checkHoneypot } from "@/lib/security";
import { sendBookingConfirmation, sendBookingNotification } from "@/lib/email";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  try {
    await checkRateLimit(req, "booking");

    const body = await req.json();

    if (checkHoneypot(body)) {
      return ok({ submitted: true });
    }

    const data = BookingSchema.parse(body);
    const ip = getClientIp(req);
    const userAgent = getUserAgent(req);
    const prisma = getPrisma();

    // Check for duplicate booking (same email + date + timeSlot)
    const existing = await prisma.booking.findFirst({
      where: {
        email: data.email,
        date: data.date,
        timeSlot: data.timeSlot,
        status: { notIn: ["CANCELLED"] },
      },
    });

    if (existing) {
      throw new ConflictError("A booking already exists for that time slot");
    }

    const booking = await prisma.booking.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        serviceId: data.serviceId,
        date: data.date,
        timeSlot: data.timeSlot,
        message: data.message,
        status: "PENDING",
      },
      include: {
        service: { select: { title: true } },
      },
    });

    logger.info("booking.created", {
      entityId: booking.id,
      ip,
      userAgent,
      metadata: { name: data.name, email: data.email, date: data.date },
    });

    const serviceName = booking.service
      ? (booking.service.title as Record<string, string>)?.en ?? ""
      : undefined;

    // Send emails
    Promise.all([
      sendBookingConfirmation({
        name: data.name,
        email: data.email,
        date: data.date,
        timeSlot: data.timeSlot,
        service: serviceName,
      }),
      sendBookingNotification({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        date: data.date,
        timeSlot: data.timeSlot,
        service: serviceName,
        message: data.message,
      }),
    ]).catch(() => {});

    return ok({ id: booking.id });
  } catch (err) {
    return handleApiError(err);
  }
}

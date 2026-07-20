"use server";

import { BookingSchema } from "@/lib/validators";
import { getPrisma } from "@/lib/db";
import { sendBookingConfirmation, sendBookingNotification } from "@/lib/email";
import { logger } from "@/lib/logger";

export type BookingState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
  bookingId?: string;
};

export async function submitBooking(
  _prevState: BookingState,
  formData: FormData
): Promise<BookingState> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || undefined,
    company: (formData.get("company") as string) || undefined,
    serviceId: (formData.get("serviceId") as string) || undefined,
    date: formData.get("date") as string,
    timeSlot: formData.get("timeSlot") as string,
    message: (formData.get("message") as string) || undefined,
  };

  const parsed = BookingSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = parsed.data;

  try {
    const prisma = getPrisma();

    const conflict = await prisma.booking.findFirst({
      where: {
        email: data.email,
        date: data.date,
        timeSlot: data.timeSlot,
        status: { notIn: ["CANCELLED"] },
      },
    });

    if (conflict) {
      return { success: false, error: "That slot is already taken. Please choose another time." };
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
      metadata: { name: data.name, email: data.email, date: data.date },
    });

    const serviceName = booking.service
      ? (booking.service.title as Record<string, string>)?.en ?? ""
      : undefined;

    await Promise.allSettled([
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
    ]);

    return { success: true, bookingId: booking.id };
  } catch {
    return { success: false, error: "Failed to create booking. Please try again." };
  }
}

import { NextRequest } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

const ALL_SLOTS = [
  "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00",
];

const BLOCKED_DAYS = [0, 6]; // Sunday, Saturday

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return ok({ available: [], reason: "invalid_date" });
    }

    const dayOfWeek = new Date(date).getDay();
    if (BLOCKED_DAYS.includes(dayOfWeek)) {
      return ok({ available: [], reason: "weekend" });
    }

    const prisma = getPrisma();
    const booked = await prisma.booking.findMany({
      where: {
        date,
        status: { notIn: ["CANCELLED"] },
      },
      select: { timeSlot: true },
    });

    const bookedSlots = new Set(booked.map((b) => b.timeSlot));
    const available = ALL_SLOTS.filter((slot) => !bookedSlots.has(slot));

    return ok({ available, date });
  } catch (err) {
    return handleApiError(err);
  }
}

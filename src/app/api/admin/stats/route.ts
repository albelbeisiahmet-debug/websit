import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { subDays, format } from "date-fns";
import { handleApiError, ok, ForbiddenError } from "@/lib/errors";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError();

    const prisma = getPrisma();

    const [
      totalMessages,
      unreadMessages,
      totalBookings,
      pendingBookings,
      totalPosts,
      publishedPosts,
      totalServices,
      recentMessages,
      recentBookings,
    ] = await Promise.all([
      prisma.message.count(),
      prisma.message.count({ where: { status: "UNREAD" } }),
      prisma.booking.count(),
      prisma.booking.count({ where: { status: "PENDING" } }),
      prisma.blogPost.count(),
      prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
      prisma.service.count(),
      prisma.message.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, subject: true, status: true, createdAt: true },
      }),
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, date: true, timeSlot: true, status: true },
      }),
    ]);

    const activityData = await Promise.all(
      Array.from({ length: 14 }, async (_, i) => {
        const dayStart = subDays(new Date(), 13 - i);
        dayStart.setHours(0, 0, 0, 0);
        const dayEnd = new Date(dayStart);
        dayEnd.setHours(23, 59, 59, 999);
        const [msgs, bks] = await Promise.all([
          prisma.message.count({ where: { createdAt: { gte: dayStart, lte: dayEnd } } }),
          prisma.booking.count({ where: { createdAt: { gte: dayStart, lte: dayEnd } } }),
        ]);
        return { date: format(dayStart, "MMM d"), messages: msgs, bookings: bks };
      })
    );

    return ok({
      messages: { total: totalMessages, unread: unreadMessages },
      bookings: { total: totalBookings, pending: pendingBookings },
      blog: { total: totalPosts, published: publishedPosts },
      services: { total: totalServices },
      recentMessages: recentMessages.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      })),
      recentBookings: recentBookings.map((b) => ({
        ...b,
        date: format(b.date, "MMM d, yyyy"),
        time: b.timeSlot,
      })),
      activityData,
    });
  } catch (err) {
    return handleApiError(err);
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { handleApiError, ok } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    if (!token && !email) {
      return NextResponse.redirect(
        new URL("/?unsubscribe=error", req.url)
      );
    }

    const prisma = getPrisma();
    const where = token ? { token } : { email: email! };

    const subscriber = await prisma.newsletterSubscriber.findUnique({ where });
    if (!subscriber) {
      return NextResponse.redirect(new URL("/?unsubscribe=not-found", req.url));
    }

    await prisma.newsletterSubscriber.update({
      where: { id: subscriber.id },
      data: {
        active: false,
        unsubscribedAt: new Date(),
      },
    });

    return NextResponse.redirect(new URL("/?unsubscribe=success", req.url));
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, token } = body as { email?: string; token?: string };

    if (!email && !token) {
      return NextResponse.json({ success: false, error: "email or token required" }, { status: 400 });
    }

    const prisma = getPrisma();
    const where = token ? { token } : { email: email! };

    const subscriber = await prisma.newsletterSubscriber.findUnique({ where });
    if (!subscriber) {
      return NextResponse.json({ success: false, error: "not found" }, { status: 404 });
    }

    await prisma.newsletterSubscriber.update({
      where: { id: subscriber.id },
      data: { active: false, unsubscribedAt: new Date() },
    });

    return ok({ unsubscribed: true });
  } catch (err) {
    return handleApiError(err);
  }
}

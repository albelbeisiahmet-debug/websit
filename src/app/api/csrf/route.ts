import { NextResponse } from "next/server";
import { generateCsrfToken, CSRF_COOKIE_NAME } from "@/lib/csrf";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// GET /api/csrf — issue a CSRF token cookie + return it in the body
// Clients should fetch this before any state-changing request
export async function GET() {
  const token = generateCsrfToken();

  const response = NextResponse.json({ csrfToken: token });

  response.cookies.set(CSRF_COOKIE_NAME, token, {
    httpOnly: false,  // must be readable by JS for the double-submit pattern
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 2, // 2 hours
  });

  return response;
}

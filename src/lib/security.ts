import { NextRequest } from "next/server";
import crypto from "crypto";

// ─── Input sanitization ───────────────────────
export function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, "")           // strip < > (basic XSS)
    .replace(/javascript:/gi, "")   // strip JS protocol
    .replace(/on\w+=/gi, "")        // strip event handlers
    .trim();
}

export function sanitizeObject<T extends Record<string, unknown>>(obj: T): T {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string") {
      result[key] = sanitizeString(value);
    } else if (Array.isArray(value)) {
      result[key] = value.map((v) =>
        typeof v === "string" ? sanitizeString(v) : v
      );
    } else {
      result[key] = value;
    }
  }
  return result as T;
}

// ─── Token generation ─────────────────────────
export function generateToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString("hex");
}

export function generateOtp(length = 6): string {
  const digits = "0123456789";
  let otp = "";
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  for (const byte of array) {
    otp += digits[byte % 10];
  }
  return otp;
}

// ─── HMAC signing ─────────────────────────────
const SIGNING_KEY = process.env.AUTH_SECRET ?? "fallback-secret-change-me";

export function sign(data: string): string {
  return crypto.createHmac("sha256", SIGNING_KEY).update(data).digest("hex");
}

export function verify(data: string, signature: string): boolean {
  const expected = sign(data);
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

// ─── Request helpers ──────────────────────────
export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

export function getUserAgent(req: NextRequest): string {
  return req.headers.get("user-agent") ?? "unknown";
}

// ─── Bot detection ────────────────────────────
const BOT_PATTERNS = [
  /bot/i, /crawler/i, /spider/i, /scraper/i, /curl/i, /wget/i, /python/i,
  /java/i, /go-http/i, /PostmanRuntime/i,
];

export function isBot(req: NextRequest): boolean {
  const ua = getUserAgent(req);
  return BOT_PATTERNS.some((p) => p.test(ua));
}

// ─── Honeypot check ───────────────────────────
export function checkHoneypot(body: Record<string, unknown>, field = "_hp"): boolean {
  // If the honeypot field has a value, it's a bot
  return Boolean(body[field]);
}

// ─── Password hashing (for user passwords) ────
export async function hashPassword(password: string): Promise<string> {
  // Using native crypto with PBKDF2 (no bcrypt dependency needed)
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = await new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(password, salt, 310000, 32, "sha256", (err, key) => {
      if (err) reject(err);
      else resolve(`${salt}:${key.toString("hex")}`);
    });
  });
  return hash;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const derivedHash = await new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(password, salt, 310000, 32, "sha256", (err, key) => {
      if (err) reject(err);
      else resolve(key.toString("hex"));
    });
  });
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(derivedHash));
}

// ─── CORS headers for public APIs ─────────────
export function corsHeaders(origin?: string): Record<string, string> {
  const allowedOrigins = [
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://targetagency.com.tr",
    "http://localhost:3000",
  ];

  const isAllowed = !origin || allowedOrigins.some((o) => o === origin);

  return {
    "Access-Control-Allow-Origin": isAllowed ? (origin ?? "*") : allowedOrigins[0],
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
    "Access-Control-Max-Age": "86400",
  };
}

import { NextRequest } from "next/server";
import { RateLimitError } from "./errors";

interface RateLimitConfig {
  window: number;  // seconds
  max: number;     // max requests per window
}

const LIMITS: Record<string, RateLimitConfig> = {
  contact:    { window: 3600, max: 5 },
  booking:    { window: 3600, max: 3 },
  newsletter: { window: 3600, max: 3 },
  upload:     { window: 3600, max: 20 },
  api:        { window: 60,   max: 60 },
  auth:       { window: 900,  max: 10 },
};

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

// In-memory store for edge/serverless (resets on cold start)
// For persistent rate limiting across instances, use the DB RateLimit table
const memoryStore = new Map<string, { count: number; resetAt: number }>();

export async function checkRateLimit(
  req: NextRequest,
  route: keyof typeof LIMITS = "api"
): Promise<void> {
  const config = LIMITS[route] ?? LIMITS.api;
  const ip = getClientIp(req);
  const key = `${route}:${ip}`;
  const now = Date.now();

  // Clean expired entries periodically
  if (Math.random() < 0.01) {
    for (const [k, v] of memoryStore.entries()) {
      if (v.resetAt < now) memoryStore.delete(k);
    }
  }

  const entry = memoryStore.get(key);

  if (!entry || entry.resetAt < now) {
    memoryStore.set(key, {
      count: 1,
      resetAt: now + config.window * 1000,
    });
    return;
  }

  if (entry.count >= config.max) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    throw new RateLimitError(retryAfter);
  }

  entry.count++;
}

export function getRateLimitHeaders(
  req: NextRequest,
  route: keyof typeof LIMITS = "api"
): Record<string, string> {
  const config = LIMITS[route] ?? LIMITS.api;
  const ip = getClientIp(req);
  const key = `${route}:${ip}`;
  const entry = memoryStore.get(key);
  const remaining = entry ? Math.max(0, config.max - entry.count) : config.max;

  return {
    "X-RateLimit-Limit": String(config.max),
    "X-RateLimit-Remaining": String(remaining),
    "X-RateLimit-Window": String(config.window),
  };
}

export function getClientIdentifier(req: NextRequest): string {
  return getClientIp(req);
}

import crypto from "crypto";

export const CSRF_COOKIE_NAME = "csrf-token";
export const CSRF_HEADER_NAME = "x-csrf-token";

function signingKey(): string {
  return process.env.AUTH_SECRET ?? "insecure-dev-fallback";
}

export function generateCsrfToken(): string {
  const random = crypto.randomBytes(32).toString("hex");
  const sig = crypto.createHmac("sha256", signingKey()).update(random).digest("hex");
  return `${random}.${sig}`;
}

export function validateCsrfToken(token: string): boolean {
  if (!token || typeof token !== "string") return false;
  const dot = token.lastIndexOf(".");
  if (dot === -1) return false;
  const random = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!random || !sig) return false;

  const expected = crypto.createHmac("sha256", signingKey()).update(random).digest("hex");

  try {
    const a = Buffer.from(expected, "hex");
    const b = Buffer.from(sig, "hex");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

// Double-submit cookie pattern: header and cookie must match AND be valid
export function isCsrfValid(headerToken: string | null, cookieToken: string | null): boolean {
  if (!headerToken || !cookieToken) return false;
  if (headerToken !== cookieToken) return false;
  return validateCsrfToken(headerToken);
}

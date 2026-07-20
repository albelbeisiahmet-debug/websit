import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

interface Check {
  status: "ok" | "error";
  latency?: number;
  error?: string;
}

export async function GET() {
  const started = Date.now();
  const checks: Record<string, Check> = {};

  // Database connectivity
  try {
    const t0 = Date.now();
    const db = getPrisma();
    await db.$queryRaw`SELECT 1`;
    checks.database = { status: "ok", latency: Date.now() - t0 };
  } catch (err) {
    checks.database = {
      status: "error",
      error: err instanceof Error ? err.message : "unreachable",
    };
  }

  const healthy = Object.values(checks).every((c) => c.status === "ok");

  return NextResponse.json(
    {
      status: healthy ? "healthy" : "degraded",
      version: process.env.npm_package_version ?? "1.0.0",
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      latency: Date.now() - started,
      checks,
    },
    {
      status: healthy ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

import { getPrisma } from "./db";

type LogLevel = "INFO" | "WARN" | "ERROR";

interface LogEntry {
  level?: LogLevel;
  action: string;
  entity?: string;
  entityId?: string;
  userId?: string;
  userEmail?: string;
  ip?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  error?: string;
}

export async function log(entry: LogEntry): Promise<void> {
  const level = entry.level ?? "INFO";

  // Always log to console
  const logFn = level === "ERROR" ? console.error : level === "WARN" ? console.warn : console.log;
  logFn(`[${level}] ${entry.action}`, {
    entity: entry.entity,
    entityId: entry.entityId,
    userId: entry.userId,
    ...(entry.metadata ?? {}),
  });

  // Persist to DB (non-blocking — don't await for performance)
  try {
    const prisma = getPrisma();
    prisma.activityLog.create({
      data: {
        level,
        action: entry.action,
        entity: entry.entity,
        entityId: entry.entityId,
        userId: entry.userId,
        userEmail: entry.userEmail,
        ip: entry.ip,
        userAgent: entry.userAgent,
        metadata: entry.metadata as Record<string, unknown>,
        error: entry.error,
      },
    }).catch(() => {
      // Silently fail — logging must never break the request
    });
  } catch {
    // DB unavailable — console only
  }
}

export const logger = {
  info: (action: string, data?: Omit<LogEntry, "action" | "level">) =>
    log({ ...data, action, level: "INFO" }),
  warn: (action: string, data?: Omit<LogEntry, "action" | "level">) =>
    log({ ...data, action, level: "WARN" }),
  error: (action: string, data?: Omit<LogEntry, "action" | "level">) =>
    log({ ...data, action, level: "ERROR" }),
};

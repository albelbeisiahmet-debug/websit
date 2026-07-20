import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  // Database
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DATABASE_URL_UNPOOLED: z.string().min(1, "DATABASE_URL_UNPOOLED is required"),

  // Auth
  AUTH_SECRET: z.string().min(32, "AUTH_SECRET must be at least 32 characters"),

  // Public
  NEXT_PUBLIC_SITE_URL: z.string().url("NEXT_PUBLIC_SITE_URL must be a valid URL"),

  // Admin
  ADMIN_EMAIL: z.string().email().default("admin@targetagency.com.tr"),
  ADMIN_PASSWORD: z.string().default(""),

  // Email
  FROM_EMAIL: z.string().email().default("noreply@targetagency.com.tr"),
  FROM_NAME: z.string().default("Target Agency"),
  ADMIN_NOTIFY_EMAIL: z.string().email().default("info@targetagency.com.tr"),

  // Third-party (optional)
  RESEND_API_KEY: z.string().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
});

export type Env = z.infer<typeof schema>;

function validate(): Env {
  const result = schema.safeParse(process.env);

  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  • ${i.path.join(".") || "root"}: ${i.message}`)
      .join("\n");
    const msg = `[startup] Missing or invalid environment variables:\n${issues}\n\nSee .env.example for all required variables.`;

    if (process.env.NODE_ENV === "production") {
      throw new Error(msg);
    }
    console.warn(`\n${msg}\n`);
    return process.env as unknown as Env;
  }

  return result.data;
}

export const env = validate();

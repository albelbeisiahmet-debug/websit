"use server";

import { ContactSchema } from "@/lib/validators";
import { getPrisma } from "@/lib/db";
import { sendContactConfirmation, sendContactNotification } from "@/lib/email";
import { logger } from "@/lib/logger";

export type ContactState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || undefined,
    subject: (formData.get("subject") as string) || undefined,
    message: formData.get("message") as string,
    _hp: formData.get("_hp") as string,
  };

  // Honeypot
  if (raw._hp) return { success: true };

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = parsed.data;

  try {
    const prisma = getPrisma();
    const message = await prisma.message.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      },
    });

    logger.info("contact.submitted", {
      entityId: message.id,
      metadata: { name: data.name, email: data.email },
    });

    await Promise.allSettled([
      sendContactConfirmation(data),
      sendContactNotification(data),
    ]);

    return { success: true };
  } catch {
    return { success: false, error: "Failed to send message. Please try again." };
  }
}

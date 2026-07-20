import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { getPrisma } from "@/lib/db";
import { uploadToCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";
import { handleApiError, ok, ForbiddenError, ServiceUnavailableError } from "@/lib/errors";
import { checkRateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/webp": "image",
  "image/gif": "image",
  "image/svg+xml": "image",
  "video/mp4": "video",
  "video/webm": "video",
  "application/pdf": "document",
  "application/zip": "document",
};

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) throw new ForbiddenError("Authentication required");

    await checkRateLimit(req, "upload");

    if (!isCloudinaryConfigured()) {
      throw new ServiceUnavailableError("File upload is not configured");
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) ?? "target-agency";
    const alt = (formData.get("alt") as string) ?? undefined;

    if (!file) {
      return ok({ success: false, error: "No file provided" }, 400 as never);
    }

    if (file.size > MAX_SIZE_BYTES) {
      return ok({ success: false, error: "File size exceeds 10 MB limit" }, 413 as never);
    }

    const mime = file.type;
    const mediaType = ALLOWED_TYPES[mime];
    if (!mediaType) {
      return ok({ success: false, error: "File type not allowed" }, 415 as never);
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await uploadToCloudinary(buffer, {
      folder,
      resourceType: mediaType === "image" ? "image" : mediaType === "video" ? "video" : "raw",
    });

    const prisma = getPrisma();
    const media = await prisma.media.create({
      data: {
        url: result.secureUrl,
        publicId: result.publicId,
        type: mediaType,
        format: result.format,
        width: result.width,
        height: result.height,
        size: result.size,
        alt,
        folder,
      },
    });

    logger.info("upload.completed", {
      entityId: media.id,
      userId: session.user.id,
      metadata: { publicId: result.publicId, size: result.size, type: mediaType },
    });

    return ok({ success: true, media });
  } catch (err) {
    return handleApiError(err);
  }
}

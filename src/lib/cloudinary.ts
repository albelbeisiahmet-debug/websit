import { v2 as cloudinary } from "cloudinary";

let configured = false;

function getCloudinary() {
  if (!configured) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    configured = true;
  }
  return cloudinary;
}

export interface UploadResult {
  url: string;
  secureUrl: string;
  publicId: string;
  width?: number;
  height?: number;
  format: string;
  size: number;
  resourceType: string;
}

export async function uploadToCloudinary(
  source: string | Buffer,
  options?: {
    folder?: string;
    publicId?: string;
    transformation?: object;
    resourceType?: "image" | "video" | "raw" | "auto";
  }
): Promise<UploadResult> {
  const cld = getCloudinary();
  const folder = options?.folder ?? "target-agency";

  const result = await cld.uploader.upload(
    source instanceof Buffer
      ? `data:application/octet-stream;base64,${source.toString("base64")}`
      : source,
    {
      folder,
      public_id: options?.publicId,
      transformation: options?.transformation,
      resource_type: options?.resourceType ?? "auto",
    }
  );

  return {
    url: result.url,
    secureUrl: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
    format: result.format,
    size: result.bytes,
    resourceType: result.resource_type,
  };
}

export async function deleteFromCloudinary(
  publicId: string,
  resourceType: "image" | "video" | "raw" = "image"
): Promise<boolean> {
  const cld = getCloudinary();
  const result = await cld.uploader.destroy(publicId, { resource_type: resourceType });
  return result.result === "ok";
}

export function getOptimizedUrl(
  publicId: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number | "auto";
    format?: string;
    crop?: string;
  }
): string {
  const cld = getCloudinary();
  return cld.url(publicId, {
    transformation: [
      {
        width: options?.width,
        height: options?.height,
        quality: options?.quality ?? "auto",
        fetch_format: options?.format ?? "auto",
        crop: options?.crop ?? "limit",
      },
    ],
    secure: true,
  });
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

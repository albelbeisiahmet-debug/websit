import Image from "next/image";
import type { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/** Named container-width presets that map to responsive `sizes` strings */
const SIZES: Record<string, string> = {
  full: "(max-width: 640px) 100vw, (max-width: 1280px) 100vw, 1280px",
  half: "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px",
  third: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  quarter: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  hero: "(max-width: 768px) 100vw, 100vw",
  card: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px",
  avatar: "64px",
  thumb: "128px",
};

export type ContainerSize = keyof typeof SIZES;

export type OptimizedImageProps = Omit<ImageProps, "alt"> & {
  /** alt is required — never empty for SEO and accessibility */
  alt: string;
  /**
   * Preset for the `sizes` attribute. Ignored when you pass `sizes` directly.
   * Defaults to "full".
   */
  containerSize?: ContainerSize;
};

function shimmerSvg(w: number, h: number): string {
  return `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1c1c1c"/>
        <stop offset="50%" stop-color="#252525"/>
        <stop offset="100%" stop-color="#1c1c1c"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="#1c1c1c"/>
    <rect width="${w}" height="${h}" fill="url(#g)">
      <animateTransform attributeName="transform" type="translate"
        from="-${w} 0" to="${w} 0" dur="1.4s" repeatCount="indefinite"/>
    </rect>
  </svg>`;
}

function toBase64(str: string): string {
  if (typeof Buffer !== "undefined") return Buffer.from(str).toString("base64");
  return btoa(str);
}

function getShimmer(w: number, h: number): string {
  return `data:image/svg+xml;base64,${toBase64(shimmerSvg(w, h))}`;
}

/**
 * Drop-in replacement for `next/image` with enforced alt, responsive sizes,
 * shimmer placeholder, and automatic lazy/eager loading based on `priority`.
 */
export function OptimizedImage({
  alt,
  className,
  containerSize = "full",
  sizes,
  priority = false,
  fill,
  width,
  height,
  placeholder,
  blurDataURL,
  ...props
}: OptimizedImageProps) {
  const resolvedSizes = sizes ?? (fill ? "100vw" : SIZES[containerSize]);

  const w = typeof width === "number" ? width : 800;
  const h = typeof height === "number" ? height : 600;

  // Shimmer placeholder for non-fill, non-custom images
  const resolvedPlaceholder = placeholder ?? (!fill ? "blur" : undefined);
  const resolvedBlurDataURL =
    blurDataURL ??
    (!fill && resolvedPlaceholder === "blur" ? getShimmer(w, h) : undefined);

  return (
    <Image
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={resolvedSizes}
      priority={priority}
      placeholder={resolvedPlaceholder}
      blurDataURL={resolvedBlurDataURL}
      className={cn(className)}
      {...props}
    />
  );
}

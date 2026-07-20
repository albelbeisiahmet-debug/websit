import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, LOCALES } from "@/lib/constants";

const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  tr: "tr_TR",
  ar: "ar_SA",
};

export interface SeoOptions {
  title: string;
  description: string;
  locale: string;
  /** Path WITHOUT locale prefix. e.g. "/about", "/blog/my-post", "" */
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  keywords?: string[];
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  locale,
  path,
  image,
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  keywords,
  noIndex = false,
}: SeoOptions): Metadata {
  const canonicalUrl = `${SITE_URL}/${locale}${path}`;

  const languages: Record<string, string> = { "x-default": `${SITE_URL}/en${path}` };
  for (const loc of LOCALES) {
    languages[loc] = `${SITE_URL}/${loc}${path}`;
  }

  // Use dynamic OG image when no explicit image is provided
  const resolvedImage =
    image ??
    `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description.slice(0, 120))}`;
  const imageUrl = resolvedImage.startsWith("http") ? resolvedImage : `${SITE_URL}${resolvedImage}`;
  const ogImages = [{ url: imageUrl, width: imageWidth, height: imageHeight, alt: imageAlt ?? title }];

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    ...(authors?.length ? { authors: authors.map((name) => ({ name })) } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: type as "website" | "article",
      locale: OG_LOCALE[locale] ?? "en_US",
      images: ogImages,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      ...(type === "article" && authors?.length ? { authors } : {}),
      ...(type === "article" && tags?.length ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@targetagency",
      site: "@targetagency",
      images: [imageUrl],
    },
  };
}

/** Derive a human-readable alt text from a filename or URL */
export function generateAltFromPath(filePath: string, suffix = "| Target Agency"): string {
  const filename = filePath.split("/").pop() ?? filePath;
  const name = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
  return suffix ? `${name} ${suffix}` : name;
}

/** Build a contextual alt tag for common asset types */
export function buildImageAlt(opts: {
  name?: string;
  context?: "hero" | "portfolio" | "team" | "blog" | "service" | "logo";
}): string {
  const { name, context } = opts;
  switch (context) {
    case "hero": return name ? `${name} — Target Agency hero` : "Target Agency hero image";
    case "portfolio": return name ? `${name} project — Target Agency portfolio` : "Portfolio project — Target Agency";
    case "team": return name ? `${name} — Target Agency team member` : "Target Agency team member";
    case "blog": return name ? `${name} — Target Agency blog` : "Target Agency blog";
    case "service": return name ? `${name} service — Target Agency` : "Target Agency service";
    case "logo": return "Target Agency logo";
    default: return name ? `${name} — Target Agency` : "Target Agency";
  }
}

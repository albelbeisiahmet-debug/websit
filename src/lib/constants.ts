export const SITE_URL = "https://targetagency.com.tr";
export const SITE_NAME = "Target Agency";
export const SITE_EMAIL = "info@targetagency.com.tr";
export const SITE_PHONE = "+90 507 124 47 24";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/targetteam.co",
  tiktok: "https://www.tiktok.com/@targetagencytr",
} as const;

export const LOCALES = ["en", "tr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
  ar: "العربية",
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  en: "🇬🇧",
  tr: "🇹🇷",
  ar: "🇸🇦",
};

export const RTL_LOCALES: Locale[] = ["ar"];

export const NAV_LINKS = [
  { href: "/about", key: "nav.about" },
  { href: "/services", key: "nav.services" },
  { href: "/portfolio", key: "nav.portfolio" },
  { href: "/pricing", key: "nav.pricing" },
  { href: "/blog", key: "nav.blog" },
  { href: "/contact", key: "nav.contact" },
] as const;

export const SERVICE_LINKS = [
  { href: "/services/web-development", key: "nav.webDevelopment" },
  { href: "/services/branding", key: "nav.branding" },
  { href: "/services/digital-marketing", key: "nav.digitalMarketing" },
  { href: "/services/social-media", key: "nav.socialMedia" },
  { href: "/ai-solutions", key: "nav.aiSolutions" },
] as const;

export const BOOKING_TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
] as const;

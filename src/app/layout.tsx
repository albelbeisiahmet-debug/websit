import type { Metadata, Viewport } from "next";
import { getLocale } from "next-intl/server";
import { inter, syne, playfair } from "@/lib/fonts";
import { SITE_URL, SITE_NAME, SITE_EMAIL } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Digital Marketing & Creative Solutions`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Premium digital marketing agency in Istanbul. Web development, branding, AI solutions, SEO, and growth strategies for ambitious brands in Turkey and the Middle East.",
  keywords: [
    "digital marketing agency",
    "web development Istanbul",
    "branding agency Turkey",
    "AI marketing solutions",
    "SEO agency Istanbul",
    "social media management",
    "Target Agency",
    "dijital pazarlama ajansı",
    "web tasarım istanbul",
    "Google Ads Turkey",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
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
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [
      {
        url: `/api/og?title=${encodeURIComponent(SITE_NAME)}&description=${encodeURIComponent("Premium digital marketing agency — web development, branding, AI & growth strategies.")}`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Digital Marketing & Creative Solutions`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@targetagency",
    site: "@targetagency",
    images: [`/api/og?title=${encodeURIComponent(SITE_NAME)}`],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#D4AF37" }],
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: `${SITE_URL}/en`,
    languages: {
      en: `${SITE_URL}/en`,
      tr: `${SITE_URL}/tr`,
      ar: `${SITE_URL}/ar`,
      "x-default": `${SITE_URL}/en`,
    },
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  category: "business",
  classification: "Digital Marketing Agency",
  other: {
    "msapplication-TileColor": "#D4AF37",
    "msapplication-config": "/browserconfig.xml",
    "format-detection": "telephone=no",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
    { media: "(prefers-color-scheme: light)", color: "#0A0A0A" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${syne.variable} ${playfair.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect to critical third-party origins */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />

        {/* RSS autodiscovery */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${SITE_NAME} Blog — RSS Feed`}
          href={`${SITE_URL}/feed.xml`}
        />

        {/* Structured data — global org identity */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              email: SITE_EMAIL,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/logo-mark.svg`,
                width: 200,
                height: 60,
              },
              sameAs: [
                "https://www.instagram.com/targetteam.co",
                "https://www.tiktok.com/@targetagencytr",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

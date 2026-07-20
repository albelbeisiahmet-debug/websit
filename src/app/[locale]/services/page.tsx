import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { servicesListSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { ServicesHero } from "@/components/sections/services-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CTASection } from "@/components/sections/cta";

const SERVICE_LIST = [
  { slug: "web-development", name: "Web Development", description: "Pixel-perfect, blazing-fast web experiences built with Next.js and React." },
  { slug: "branding", name: "Branding & Identity", description: "Distinctive visual identities that capture your brand's essence." },
  { slug: "digital-marketing", name: "Digital Marketing", description: "Data-driven marketing strategies that expand your reach." },
  { slug: "social-media", name: "Social Media Management", description: "Strategic social media that builds engaged communities." },
  { slug: "seo", name: "SEO & Growth", description: "Technical SEO and content strategies that rank you higher." },
  { slug: "google-ads", name: "Google Ads", description: "High-converting Google Search, Shopping, and PMax campaigns." },
  { slug: "meta-ads", name: "Meta Ads", description: "Facebook and Instagram campaigns for awareness and sales." },
  { slug: "tiktok-ads", name: "TikTok Ads", description: "Native TikTok advertising that reaches modern audiences." },
  { slug: "video-production", name: "Video Production", description: "Brand films, social content, and corporate productions." },
  { slug: "photography", name: "Photography", description: "Commercial photography for brands that elevates your visual identity." },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });

  return buildMetadata({
    title: `${t("heading")} | Target Agency`,
    description: t("subheading"),
    locale,
    path: "/services",
    keywords: [
      "digital agency services",
      "web development Istanbul",
      "social media management Turkey",
      "Google Ads management",
      "branding agency Istanbul",
      "SEO services Turkey",
    ],
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([{ name: "Home", href: "" }, { name: "Services" }], locale),
          servicesListSchema(SERVICE_LIST, locale),
        ]}
      />
      <ServicesHero />
      <ServicesGrid locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

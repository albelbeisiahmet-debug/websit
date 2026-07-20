import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, websiteSchema, localBusinessSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { StatsSection } from "@/components/sections/stats";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { ProcessSection } from "@/components/sections/process";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { PartnersSection } from "@/components/sections/partners";
import { IndustriesSection } from "@/components/sections/industries";
import { FAQPreviewSection } from "@/components/sections/faq-preview";
import { LatestArticlesSection } from "@/components/sections/latest-articles";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildMetadata({
    title: t("defaultTitle"),
    description: t("defaultDescription"),
    locale,
    path: "",
    keywords: [
      "digital marketing agency Istanbul",
      "web development Turkey",
      "branding agency",
      "SEO Turkey",
      "AI marketing",
      "dijital pazarlama",
      SITE_NAME,
    ],
    imageAlt: `${SITE_NAME} — Premium Digital Marketing Agency`,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* Schema.org structured data */}
      <JsonLd
        schema={[
          organizationSchema(),
          websiteSchema(locale),
          localBusinessSchema(),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE_URL}/${locale}/#webpage`,
            url: `${SITE_URL}/${locale}`,
            name: `${SITE_NAME} — Digital Marketing & Creative Solutions`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: `${SITE_URL}/api/og?title=${encodeURIComponent(SITE_NAME)}`,
              width: 1200,
              height: 630,
            },
          },
        ]}
      />

      <Hero locale={locale as Locale} />
      <StatsSection />
      <ServicesSection locale={locale as Locale} />
      <WhyChooseSection />
      <ProcessSection />
      <PortfolioPreview locale={locale as Locale} />
      <TestimonialsSection />
      <PricingPreview locale={locale as Locale} />
      <PartnersSection />
      <IndustriesSection />
      <FAQPreviewSection locale={locale as Locale} />
      <LatestArticlesSection locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

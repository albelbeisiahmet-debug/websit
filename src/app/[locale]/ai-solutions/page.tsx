import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { AISolutionsPage } from "@/components/sections/ai-solutions-page";
import { CTASection } from "@/components/sections/cta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "AI Solutions — Smarter Marketing with Artificial Intelligence",
    description:
      "Harness AI to supercharge your marketing: automated content generation, AI-powered ad optimization, intelligent chatbots, and predictive analytics.",
    locale,
    path: "/ai-solutions",
    keywords: [
      "AI marketing solutions",
      "artificial intelligence marketing Turkey",
      "AI chatbot agency",
      "automated marketing AI",
      "AI content generation",
      "machine learning marketing",
    ],
  });
}

export default async function AIPage({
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
          serviceSchema({
            name: "AI Marketing Solutions",
            description:
              "AI-powered marketing tools: automated content generation, intelligent chatbots, predictive analytics, and campaign optimization.",
            slug: "ai-solutions",
            locale,
          }),
          breadcrumbSchema([{ name: "Home", href: "" }, { name: "AI Solutions" }], locale),
        ]}
      />
      <AISolutionsPage locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

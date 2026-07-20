import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { PricingFull } from "@/components/sections/pricing-full";
import { CTASection } from "@/components/sections/cta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Pricing — Transparent, Flexible Plans",
    description:
      "Transparent, flexible pricing for businesses of every stage. No hidden fees, clear deliverables, and exceptional returns on investment.",
    locale,
    path: "/pricing",
    keywords: [
      "digital agency pricing",
      "web development cost Turkey",
      "marketing agency packages",
      "SEO pricing Istanbul",
      "branding agency cost",
    ],
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        schema={[breadcrumbSchema([{ name: "Home", href: "" }, { name: "Pricing" }], locale)]}
      />
      <PageHeader
        eyebrow="Pricing"
        title="Invest in growth,"
        titleAccent="not overhead"
        description="We price based on the value we deliver, not the hours we clock. Clear deliverables, predictable costs, measurable returns."
        center
      />
      <PricingFull locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

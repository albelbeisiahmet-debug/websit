import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, organizationSchema } from "@/lib/structured-data";
import { AboutHero } from "@/components/sections/about-hero";
import { AboutMission } from "@/components/sections/about-mission";
import { AboutTeam } from "@/components/sections/about-team";
import { CTASection } from "@/components/sections/cta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return buildMetadata({
    title: `${t("heading")} | Target Agency`,
    description: t("subheading"),
    locale,
    path: "/about",
    keywords: [
      "about Target Agency",
      "digital marketing team Istanbul",
      "agency history",
      "our story",
      "Target Agency team",
    ],
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema(
            [{ name: "Home", href: "" }, { name: t("heading") }],
            locale
          ),
          {
            ...organizationSchema(),
            mainEntityOfPage: { "@type": "WebPage", name: t("heading") },
          },
        ]}
      />
      <AboutHero locale={locale as Locale} />
      <AboutMission />
      <AboutTeam />
      <CTASection locale={locale as Locale} />
    </>
  );
}

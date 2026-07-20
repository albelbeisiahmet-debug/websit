import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { portfolioProjects } from "@/data/portfolio";
import { PageHeader } from "@/components/shared/page-header";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { CTASection } from "@/components/sections/cta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Portfolio — Award-Winning Work",
    description:
      "120+ projects delivered for brands in Turkey, the GCC, and globally. Web development, branding, digital marketing, and AI — see the results for yourself.",
    locale,
    path: "/portfolio",
    keywords: [
      "digital agency portfolio",
      "web design portfolio Istanbul",
      "branding portfolio Turkey",
      "case studies digital marketing",
      "agency work examples",
    ],
  });
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const portfolioListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} Portfolio`,
    description: "Award-winning digital work across web development, branding, and marketing.",
    url: `${SITE_URL}/${locale}/portfolio`,
    numberOfItems: portfolioProjects.length,
    itemListElement: portfolioProjects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: project.title,
      url: `${SITE_URL}/${locale}/portfolio/${project.slug}`,
      description: project.description,
    })),
  };

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([{ name: "Home", href: "" }, { name: "Portfolio" }], locale),
          portfolioListSchema,
        ]}
      />
      <PageHeader
        eyebrow="Our Work"
        title="Projects that"
        titleAccent="define industries"
        description="We don't just build things — we build things that matter. Here's a selection of work that moved the needle for our clients."
      />
      <PortfolioGrid locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";
import { caseStudySchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CaseStudyDetail } from "@/components/sections/case-study-detail";
import { CTASection } from "@/components/sections/cta";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found | Target Agency" };

  return buildMetadata({
    title: `${cs.title} | Target Agency`,
    description: cs.summary,
    locale,
    path: `/case-studies/${slug}`,
    type: "article",
    publishedTime: new Date(`${cs.year}-01-01`).toISOString(),
    keywords: [
      cs.client,
      cs.industry,
      ...cs.services,
      "case study",
      "Target Agency",
    ],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <>
      <JsonLd
        schema={[
          caseStudySchema({
            title: cs.title,
            summary: cs.summary,
            slug: cs.slug,
            client: cs.client,
            industry: cs.industry,
            year: cs.year,
            locale,
          }),
          breadcrumbSchema(
            [
              { name: "Home", href: "" },
              { name: "Case Studies", href: "/case-studies" },
              { name: cs.client },
            ],
            locale
          ),
        ]}
      />

      <div className="container mx-auto px-6 pt-6">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: "Case Studies", href: "/case-studies" },
            { label: cs.client },
          ]}
        />
      </div>

      <CaseStudyDetail caseStudy={cs} locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

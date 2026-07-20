import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { PageHeader } from "@/components/shared/page-header";
import { CaseStudiesList } from "@/components/sections/case-studies-list";
import { CTASection } from "@/components/sections/cta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Case Studies — Real Results",
    description:
      "Real projects, real results. Deep-dive case studies showing the strategies, execution, and measurable outcomes we delivered for our clients.",
    locale,
    path: "/case-studies",
    keywords: [
      "digital marketing case studies",
      "web development results",
      "agency success stories",
      "client results Turkey",
      "ROI digital marketing",
    ],
  });
}

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        schema={[breadcrumbSchema([{ name: "Home", href: "" }, { name: "Case Studies" }], locale)]}
      />
      <PageHeader
        eyebrow="Case Studies"
        title="Results, not"
        titleAccent="promises"
        description="We let our work speak. Every case study shows the challenge we faced, the strategy we built, and the numbers we delivered."
      />
      <CaseStudiesList locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

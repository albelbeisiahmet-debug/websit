import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { notFound } from "next/navigation";
import { portfolioProjects } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";
import { portfolioItemSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CTASection } from "@/components/sections/cta";
import { PortfolioDetail } from "@/components/sections/portfolio-detail";

export async function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found | Target Agency" };

  return buildMetadata({
    title: `${project.title} — ${project.result} | Target Agency`,
    description: project.description,
    locale,
    path: `/portfolio/${slug}`,
    keywords: [
      project.title,
      project.service,
      project.category,
      ...project.tags,
      "Target Agency portfolio",
    ],
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        schema={[
          portfolioItemSchema({
            title: project.title,
            description: project.description,
            slug: project.slug,
            service: project.service,
            year: project.year,
            locale,
          }),
          breadcrumbSchema(
            [
              { name: "Home", href: "" },
              { name: "Portfolio", href: "/portfolio" },
              { name: project.title },
            ],
            locale
          ),
        ]}
      />

      <div className="container mx-auto px-6 pt-6">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: "Portfolio", href: "/portfolio" },
            { label: project.title },
          ]}
        />
      </div>

      <PortfolioDetail project={project} locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

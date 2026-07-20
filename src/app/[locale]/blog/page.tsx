import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { blogPosts } from "@/data/blog";
import { PageHeader } from "@/components/shared/page-header";
import { BlogListing } from "@/components/sections/blog-listing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Blog — Digital Marketing Insights",
    description:
      "Strategy, insights, and analysis from the Target Agency team. Digital marketing, AI, web development, and growth for ambitious brands.",
    locale,
    path: "/blog",
    keywords: [
      "digital marketing blog",
      "marketing insights",
      "SEO tips",
      "web development articles",
      "AI marketing guide",
      "growth strategy",
    ],
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/${locale}/blog#blog`,
    name: `${SITE_NAME} Blog`,
    description:
      "Strategy, insights, and analysis from the Target Agency team.",
    url: `${SITE_URL}/${locale}/blog`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: blogPosts.slice(0, 6).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/${locale}/blog/${post.slug}`,
      datePublished: new Date(post.date).toISOString(),
      author: { "@type": "Person", name: post.author },
    })),
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema([{ name: "Home", href: "" }, { name: "Blog" }], locale), blogListSchema]} />
      <PageHeader
        eyebrow="Insights"
        title="Ideas that"
        titleAccent="move the needle"
        description="Thought leadership, strategy breakdowns, and practical guides from our team of digital specialists."
      />
      <BlogListing locale={locale as Locale} />
    </>
  );
}

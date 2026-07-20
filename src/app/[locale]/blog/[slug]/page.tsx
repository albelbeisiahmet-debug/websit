import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BlogPost } from "@/components/sections/blog-post";
import { CTASection } from "@/components/sections/cta";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | Target Agency" };

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    locale,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: new Date(post.date).toISOString(),
    modifiedTime: new Date(post.date).toISOString(),
    authors: [post.author],
    tags: post.tags,
    keywords: [...post.tags, "digital marketing", "Target Agency blog"],
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        schema={[
          blogPostingSchema({
            title: post.title,
            excerpt: post.excerpt,
            slug: post.slug,
            author: post.author,
            date: post.date,
            tags: post.tags,
            locale,
          }),
          breadcrumbSchema(
            [
              { name: "Home", href: "" },
              { name: "Blog", href: "/blog" },
              { name: post.title },
            ],
            locale
          ),
        ]}
      />

      <div className="container mx-auto px-6 pt-6">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <BlogPost post={post} locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

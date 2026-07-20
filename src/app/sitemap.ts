import type { MetadataRoute } from "next";
import { SITE_URL, LOCALES } from "@/lib/constants";
import { blogPosts } from "@/data/blog";
import { portfolioProjects } from "@/data/portfolio";
import { caseStudies } from "@/data/case-studies";

const SERVICE_SLUGS = [
  "web-development",
  "branding",
  "digital-marketing",
  "social-media",
  "seo",
  "google-ads",
  "meta-ads",
  "tiktok-ads",
  "video-production",
  "photography",
];

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

function entry(
  path: string,
  priority: number,
  changeFrequency: ChangeFreq,
  lastModified?: Date
): MetadataRoute.Sitemap[number] {
  const langs: Record<string, string> = { "x-default": `${SITE_URL}/en${path}` };
  for (const loc of LOCALES) {
    langs[loc] = `${SITE_URL}/${loc}${path}`;
  }
  return {
    url: `${SITE_URL}/en${path}`, // canonical is en
    lastModified: lastModified ?? new Date(),
    changeFrequency,
    priority,
    alternates: { languages: langs },
  };
}

const STATIC_ROUTES: Array<{ path: string; priority: number; freq: ChangeFreq }> = [
  { path: "", priority: 1.0, freq: "weekly" },
  { path: "/about", priority: 0.85, freq: "monthly" },
  { path: "/services", priority: 0.95, freq: "weekly" },
  { path: "/portfolio", priority: 0.9, freq: "weekly" },
  { path: "/case-studies", priority: 0.88, freq: "monthly" },
  { path: "/pricing", priority: 0.88, freq: "monthly" },
  { path: "/blog", priority: 0.92, freq: "daily" },
  { path: "/contact", priority: 0.85, freq: "monthly" },
  { path: "/faq", priority: 0.75, freq: "monthly" },
  { path: "/book-meeting", priority: 0.8, freq: "monthly" },
  { path: "/ai-solutions", priority: 0.85, freq: "monthly" },
  { path: "/privacy", priority: 0.3, freq: "yearly" },
  { path: "/terms", priority: 0.3, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Static routes
  for (const { path, priority, freq } of STATIC_ROUTES) {
    entries.push(entry(path, priority, freq));
  }

  // Service detail pages
  for (const slug of SERVICE_SLUGS) {
    entries.push(entry(`/services/${slug}`, 0.88, "monthly"));
  }

  // Blog posts
  for (const post of blogPosts) {
    entries.push(entry(`/blog/${post.slug}`, 0.78, "monthly", new Date(post.date)));
  }

  // Portfolio projects
  for (const project of portfolioProjects) {
    entries.push(entry(`/portfolio/${project.slug}`, 0.72, "monthly"));
  }

  // Case studies
  for (const cs of caseStudies) {
    entries.push(entry(`/case-studies/${cs.slug}`, 0.75, "monthly"));
  }

  return entries;
}

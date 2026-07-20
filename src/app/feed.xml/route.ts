import { blogPosts } from "@/data/blog";
import { SITE_URL, SITE_NAME, SITE_EMAIL } from "@/lib/constants";

export const dynamic = "force-static";
export const revalidate = 3600;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const lastBuildDate = new Date().toUTCString();
  const feedUrl = `${SITE_URL}/feed.xml`;
  const blogUrl = `${SITE_URL}/en/blog`;

  const items = posts
    .map((post) => {
      const postUrl = `${SITE_URL}/en/blog/${post.slug}`;
      const pubDate = new Date(post.date).toUTCString();
      const categories = post.tags.map((t) => `    <category>${escapeXml(t)}</category>`).join("\n");

      return `  <item>
    <title><![CDATA[${post.title}]]></title>
    <description><![CDATA[${post.excerpt}]]></description>
    <link>${postUrl}</link>
    <guid isPermaLink="true">${postUrl}</guid>
    <pubDate>${pubDate}</pubDate>
    <author>${escapeXml(SITE_EMAIL)} (${escapeXml(post.author)})</author>
${categories}
  </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(SITE_NAME)} Blog</title>
    <description>Strategy, insights, and analysis from the ${escapeXml(SITE_NAME)} team. Digital marketing, AI, web development, and growth for ambitious brands.</description>
    <link>${blogUrl}</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>
    <language>en-US</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <ttl>60</ttl>
    <managingEditor>${escapeXml(SITE_EMAIL)} (${escapeXml(SITE_NAME)})</managingEditor>
    <webMaster>${escapeXml(SITE_EMAIL)} (${escapeXml(SITE_NAME)})</webMaster>
    <copyright>© ${new Date().getFullYear()} ${escapeXml(SITE_NAME)}. All rights reserved.</copyright>
    <image>
      <url>${SITE_URL}/logo-mark.svg</url>
      <title>${escapeXml(SITE_NAME)} Blog</title>
      <link>${blogUrl}</link>
      <width>144</width>
      <height>144</height>
    </image>
    <category>Digital Marketing</category>
    <category>Web Development</category>
    <category>SEO</category>
    <category>AI</category>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

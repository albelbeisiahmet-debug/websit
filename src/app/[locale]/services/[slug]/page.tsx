import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { ServiceDetail } from "@/components/sections/service-detail";
import { CTASection } from "@/components/sections/cta";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";

const serviceData: Record<string, {
  titleEn: string;
  descriptionEn: string;
  heroTagline: string;
  gradient: string;
  keywords: string[];
  features: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
}> = {
  "web-development": {
    titleEn: "Web Development",
    descriptionEn: "We build pixel-perfect, blazing-fast web experiences that convert visitors into customers.",
    heroTagline: "Engineering excellence, pixel perfection.",
    gradient: "from-amber-950/50 via-zinc-900 to-zinc-900",
    keywords: ["web development Istanbul", "Next.js development", "React agency Turkey", "e-commerce development"],
    features: [
      { title: "Next.js & React", description: "Server-rendered applications with the latest React features for maximum performance." },
      { title: "E-Commerce", description: "Scalable online stores with seamless checkout experiences and inventory management." },
      { title: "Performance-First", description: "Lighthouse 100 is our standard. Every byte optimized for speed." },
      { title: "Accessibility", description: "WCAG 2.1 AA compliant interfaces that work for everyone." },
      { title: "Custom CMS", description: "Headless CMS integrations or custom admin panels built to your workflow." },
      { title: "API Integration", description: "Connect to any third-party service — payment gateways, CRMs, ERPs, and more." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Deep dive into your business, users, and goals. We document requirements and define success metrics." },
      { step: "02", title: "Design", description: "Wireframes evolve into high-fidelity designs. Every interaction prototyped before a line of code is written." },
      { step: "03", title: "Development", description: "Agile sprints with weekly demos. TypeScript-first, test-covered, and built to scale." },
      { step: "04", title: "Launch & Grow", description: "Deployment, monitoring setup, and ongoing optimization. We don't disappear after launch." },
    ],
  },
  "branding": {
    titleEn: "Branding & Identity",
    descriptionEn: "We craft distinctive visual identities that capture your brand's essence and captivate your audience.",
    heroTagline: "Your brand is a promise. We make it unforgettable.",
    gradient: "from-violet-950/50 via-zinc-900 to-zinc-900",
    keywords: ["branding agency Istanbul", "logo design Turkey", "brand identity design", "visual identity"],
    features: [
      { title: "Brand Strategy", description: "Positioning, messaging framework, and competitive differentiation." },
      { title: "Logo Design", description: "Timeless marks that work at every size and across every medium." },
      { title: "Visual Identity System", description: "Typography, color palette, iconography, and usage guidelines." },
      { title: "Brand Guidelines", description: "Comprehensive documentation so your brand stays consistent everywhere." },
      { title: "Collateral Design", description: "Business cards, presentations, proposals, and marketing materials." },
      { title: "Brand Audit", description: "Honest assessment of your current brand and a clear roadmap for improvement." },
    ],
    process: [
      { step: "01", title: "Brand Discovery", description: "Brand workshops, competitor analysis, and audience research to uncover your unique positioning." },
      { step: "02", title: "Strategy", description: "Messaging framework, tone of voice, and core brand pillars defined before any visual work begins." },
      { step: "03", title: "Visual Exploration", description: "Multiple creative directions explored, refined through collaborative feedback rounds." },
      { step: "04", title: "Delivery", description: "Final assets in all required formats, full brand guidelines, and a handover session." },
    ],
  },
  "digital-marketing": {
    titleEn: "Digital Marketing",
    descriptionEn: "Data-driven marketing strategies that expand your reach and convert visitors into loyal customers.",
    heroTagline: "Every campaign tells a story. Ours drive results.",
    gradient: "from-blue-950/50 via-zinc-900 to-zinc-900",
    keywords: ["digital marketing Turkey", "performance marketing Istanbul", "marketing agency", "PPC management"],
    features: [
      { title: "PPC & Paid Ads", description: "Google, Meta, and TikTok campaigns optimized for maximum ROI." },
      { title: "Email Marketing", description: "Automated sequences and broadcast campaigns that nurture and convert." },
      { title: "Conversion Optimization", description: "A/B testing, heatmaps, and funnel analysis to squeeze more from existing traffic." },
      { title: "Analytics & Tracking", description: "GA4 setup, custom dashboards, and actionable monthly reports." },
      { title: "Funnel Strategy", description: "Top-to-bottom customer journey mapping and content strategy." },
      { title: "Marketing Automation", description: "CRM integrations, lead scoring, and automated nurture workflows." },
    ],
    process: [
      { step: "01", title: "Audit", description: "Full audit of current channels, spend, and performance. Identify quick wins and strategic gaps." },
      { step: "02", title: "Strategy", description: "Channel mix, budget allocation, and 90-day roadmap agreed with your team." },
      { step: "03", title: "Execute", description: "Campaigns live within days. Weekly performance reviews keep us on course." },
      { step: "04", title: "Optimize", description: "Continuous testing and iteration. Every month better than the last." },
    ],
  },
  "social-media": {
    titleEn: "Social Media",
    descriptionEn: "Strategic social media management that builds engaged communities and amplifies your brand voice.",
    heroTagline: "Your audience is waiting. We bring them to you.",
    gradient: "from-rose-950/50 via-zinc-900 to-zinc-900",
    keywords: ["social media management Turkey", "Instagram management Istanbul", "TikTok marketing", "social media agency"],
    features: [
      { title: "Content Strategy", description: "Monthly content calendars aligned with your brand pillars and seasonal moments." },
      { title: "Instagram & TikTok", description: "Short-form video, reels, and static content that stops the scroll." },
      { title: "Community Management", description: "Responsive comment and DM management to build genuine relationships." },
      { title: "Influencer Partnerships", description: "Vetted influencer campaigns matched to your audience and budget." },
      { title: "Paid Social", description: "Targeted ad campaigns on Facebook, Instagram, TikTok, and LinkedIn." },
      { title: "Performance Reporting", description: "Clear monthly reports with engagement, reach, follower growth, and ROI metrics." },
    ],
    process: [
      { step: "01", title: "Profile Audit", description: "Review of current presence, content quality, audience insights, and competitor benchmarking." },
      { step: "02", title: "Strategy & Tone", description: "Define brand voice, content pillars, posting cadence, and platform priorities." },
      { step: "03", title: "Content Creation", description: "Monthly content batch produced and scheduled, with approval before publishing." },
      { step: "04", title: "Grow & Report", description: "Monthly reports on growth, engagement, and leads. Strategy refined based on data." },
    ],
  },
  "seo": {
    titleEn: "SEO & Growth",
    descriptionEn: "Technical SEO and content strategies that rank you higher and drive sustainable organic growth.",
    heroTagline: "Page one isn't a goal. It's a minimum standard.",
    gradient: "from-cyan-950/50 via-zinc-900 to-zinc-900",
    keywords: ["SEO agency Istanbul", "technical SEO Turkey", "SEO services", "organic growth", "Google ranking"],
    features: [
      { title: "Technical SEO Audit", description: "Full crawl analysis — Core Web Vitals, structured data, crawlability, and indexing." },
      { title: "Keyword Research", description: "Intent-mapped keyword clusters that align with your customer's journey." },
      { title: "On-Page Optimization", description: "Title tags, meta descriptions, content structure, and internal linking." },
      { title: "Link Building", description: "White-hat outreach and digital PR to build domain authority." },
      { title: "Local SEO", description: "Google Business optimization, local citations, and geo-targeted content." },
      { title: "Monthly Reporting", description: "Ranking movements, traffic gains, and backlink growth tracked every month." },
    ],
    process: [
      { step: "01", title: "Technical Audit", description: "Identify and prioritize technical issues blocking your rankings. Fix the foundation first." },
      { step: "02", title: "Content Strategy", description: "Topic clusters, pillar pages, and supporting content mapped to keyword opportunities." },
      { step: "03", title: "Implement & Optimize", description: "On-page changes, schema markup, speed improvements, and content publishing." },
      { step: "04", title: "Build Authority", description: "Link building campaigns and digital PR to grow domain rating month over month." },
    ],
  },
  "google-ads": {
    titleEn: "Google Ads",
    descriptionEn: "High-converting Google Search, Shopping, and Performance Max campaigns managed by certified specialists.",
    heroTagline: "Your competitors are bidding. We're winning.",
    gradient: "from-blue-950/60 via-zinc-900 to-zinc-900",
    keywords: ["Google Ads Turkey", "Google Ads management Istanbul", "PPC agency", "Search Ads specialist"],
    features: [
      { title: "Search Campaigns", description: "Intent-driven keyword targeting to capture buyers at the moment of decision." },
      { title: "Shopping & PMax", description: "Product feed optimization and Performance Max campaigns for e-commerce growth." },
      { title: "Display & Remarketing", description: "Brand awareness and re-engagement campaigns across the Google Display Network." },
      { title: "Conversion Tracking", description: "Pixel-perfect GA4 and Google Tag Manager setup to measure every micro-conversion." },
      { title: "Bid Strategy Optimization", description: "Smart bidding strategies tuned to your actual cost-per-acquisition targets." },
      { title: "Landing Page Review", description: "We don't just run ads — we review and improve the pages they point to." },
    ],
    process: [
      { step: "01", title: "Account Audit", description: "Full review of existing campaigns, waste analysis, and quick-win identification before spending a cent more." },
      { step: "02", title: "Strategy & Structure", description: "Campaign architecture, keyword research, audience lists, and ad copy crafted to your goals." },
      { step: "03", title: "Launch & Test", description: "Campaigns go live with A/B-tested ads. Weekly performance check-ins in the first month." },
      { step: "04", title: "Optimize & Scale", description: "Continuous bid optimization, negative keyword management, and budget reallocation to top performers." },
    ],
  },
  "meta-ads": {
    titleEn: "Meta Ads",
    descriptionEn: "Facebook and Instagram ad campaigns engineered for awareness, lead generation, and e-commerce sales.",
    heroTagline: "Stop the scroll. Start the conversation.",
    gradient: "from-indigo-950/60 via-zinc-900 to-zinc-900",
    keywords: ["Meta Ads Turkey", "Facebook Ads Istanbul", "Instagram advertising", "social media ads"],
    features: [
      { title: "Creative Strategy", description: "Ad concepts designed for the feed — thumb-stopping visuals and copy that converts." },
      { title: "Audience Targeting", description: "Custom audiences, lookalikes, and interest stacks built from first-party data." },
      { title: "Lead Generation", description: "Instant forms and lead ad campaigns that drive high-quality inquiries at scale." },
      { title: "Catalogue & DPA", description: "Dynamic product ads that retarget visitors with the exact products they viewed." },
      { title: "A/B Testing Framework", description: "Systematic creative and audience testing to continuously improve performance." },
      { title: "Meta Pixel & CAPI", description: "Accurate conversion measurement via Conversions API to survive iOS signal loss." },
    ],
    process: [
      { step: "01", title: "Audience Research", description: "Deep analysis of your ideal customer profile, purchase behavior, and competitive landscape." },
      { step: "02", title: "Creative Development", description: "Ad concepts, copy, and visuals produced and approved before launch." },
      { step: "03", title: "Launch & Learn", description: "Structured testing phase with controlled variables to identify winning combinations fast." },
      { step: "04", title: "Scale Winners", description: "Budget shifted to proven creatives and audiences. New tests run continuously to prevent fatigue." },
    ],
  },
  "tiktok-ads": {
    titleEn: "TikTok Ads",
    descriptionEn: "Native TikTok advertising that reaches Gen Z and Millennial audiences where they actually spend time.",
    heroTagline: "Don't make ads. Make TikToks.",
    gradient: "from-pink-950/50 via-zinc-900 to-zinc-900",
    keywords: ["TikTok Ads Turkey", "TikTok advertising Istanbul", "TikTok marketing agency", "short form video ads"],
    features: [
      { title: "In-Feed Ads", description: "Native video ads that appear in the For You page alongside organic content." },
      { title: "Spark Ads", description: "Boost existing organic posts from your account or creator partners for amplified reach." },
      { title: "TopView & Brand Takeover", description: "Premium placements for product launches and brand awareness moments." },
      { title: "Creator Collaboration", description: "Vetted creator partnerships for authentic UGC-style content that outperforms polished ads." },
      { title: "TikTok Shop", description: "Product catalog integration, live shopping, and shoppable video campaigns." },
      { title: "Pixel & Attribution", description: "Accurate conversion tracking via TikTok Pixel and Events API." },
    ],
    process: [
      { step: "01", title: "Content Audit", description: "Review your existing content, competitors, and trending formats in your niche." },
      { step: "02", title: "Creative Production", description: "Native-feeling video ads produced in vertical format, optimized for sound-on and sound-off." },
      { step: "03", title: "Campaign Launch", description: "Targeted campaigns using interest, behavior, and lookalike audiences on TikTok's ad platform." },
      { step: "04", title: "Iterate Fast", description: "Creative refresh cycles every 2–3 weeks to prevent fatigue and stay ahead of the algorithm." },
    ],
  },
  "video-production": {
    titleEn: "Video Production",
    descriptionEn: "Brand films, social content, product videos, and corporate productions crafted for maximum impact.",
    heroTagline: "Moving images. Moving results.",
    gradient: "from-orange-950/50 via-zinc-900 to-zinc-900",
    keywords: ["video production Istanbul", "brand film Turkey", "corporate video", "social media video"],
    features: [
      { title: "Brand Films", description: "Cinematic brand stories that communicate your positioning in under 90 seconds." },
      { title: "Social Content", description: "Vertical and square format videos optimized for Instagram, TikTok, and YouTube Shorts." },
      { title: "Product Videos", description: "Showcase your product's features and benefits with studio-quality production." },
      { title: "Corporate Video", description: "Team introductions, office tours, and event coverage for B2B audiences." },
      { title: "Motion Graphics", description: "Animated explainers, data visualizations, and branded title sequences." },
      { title: "Post-Production", description: "Color grading, sound design, subtitle embedding, and multi-format export." },
    ],
    process: [
      { step: "01", title: "Pre-Production", description: "Creative brief, script, storyboard, location scouting, and talent coordination." },
      { step: "02", title: "Production", description: "Film day with our in-house crew in Istanbul or Dubai, or on-location anywhere in the region." },
      { step: "03", title: "Post-Production", description: "Editing, color grading, sound design, and motion graphics. Two rounds of revision included." },
      { step: "04", title: "Delivery", description: "Master files and platform-optimized exports (YouTube, Instagram, TikTok, web) with captions." },
    ],
  },
  "photography": {
    titleEn: "Photography",
    descriptionEn: "Commercial photography for brands — product, lifestyle, corporate, and architectural — that elevates your visual identity.",
    heroTagline: "Every frame, a statement.",
    gradient: "from-amber-950/40 via-zinc-900 to-zinc-900",
    keywords: ["commercial photography Istanbul", "brand photography Turkey", "product photography", "corporate photography"],
    features: [
      { title: "Product Photography", description: "Studio and lifestyle product shots optimized for e-commerce and advertising." },
      { title: "Brand & Lifestyle", description: "Storytelling imagery that puts your product or service in context." },
      { title: "Corporate & Team", description: "Professional headshots, executive portraits, and team photography." },
      { title: "Architectural & Interior", description: "Real estate, hospitality, and retail space photography for listings and marketing." },
      { title: "Event Coverage", description: "Corporate events, product launches, and brand activations documented professionally." },
      { title: "Retouching & Art Direction", description: "Full post-production retouching and art direction to match your brand's aesthetic." },
    ],
    process: [
      { step: "01", title: "Brief & Moodboard", description: "Creative brief and visual moodboard developed with your team before the shoot." },
      { step: "02", title: "Shoot Day", description: "In-studio or on-location shoot in Istanbul, Dubai, or arranged anywhere in the region." },
      { step: "03", title: "Selection & Edit", description: "You select hero images from a proof gallery. We retouch and grade to the agreed aesthetic." },
      { step: "04", title: "Delivery", description: "High-resolution files + web-optimized versions delivered via a private download link." },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = serviceData[slug];
  if (!data) return { title: "Service Not Found | Target Agency" };

  return buildMetadata({
    title: `${data.titleEn} Services | Target Agency`,
    description: data.descriptionEn,
    locale,
    path: `/services/${slug}`,
    keywords: data.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = serviceData[slug];
  if (!data) notFound();

  return (
    <>
      <JsonLd
        schema={[
          serviceSchema({
            name: data.titleEn,
            description: data.descriptionEn,
            slug,
            locale,
          }),
          breadcrumbSchema(
            [
              { name: "Home", href: "" },
              { name: "Services", href: "/services" },
              { name: data.titleEn },
            ],
            locale
          ),
        ]}
      />

      <div className="container mx-auto px-6 pt-6">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: "Services", href: "/services" },
            { label: data.titleEn },
          ]}
        />
      </div>

      <ServiceDetail service={data} locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

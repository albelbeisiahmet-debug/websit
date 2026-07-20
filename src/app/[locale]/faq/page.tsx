import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { faqPageSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { FAQPageFull } from "@/components/sections/faq-page";
import { CTASection } from "@/components/sections/cta";

// Representative FAQs for structured data (mirrors what FAQPageFull displays)
const SCHEMA_FAQS = [
  {
    question: "How much does a website cost?",
    answer:
      "Our web development projects start at $5,000 for simple marketing sites and range to $40,000+ for complex web applications. We provide a detailed, fixed-price proposal after our discovery call so there are no surprises.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A typical marketing website takes 6–8 weeks from kickoff to launch. Branding projects take 4–6 weeks. Complex web applications and e-commerce stores range from 10–20 weeks depending on scope.",
  },
  {
    question: "Do you work with clients outside of Turkey?",
    answer:
      "Yes — we work with clients across Turkey, the GCC (UAE, Saudi Arabia, Qatar, Kuwait), Europe, and globally. Our team speaks English, Turkish, and Arabic. Time zones are never a barrier.",
  },
  {
    question: "What makes Target Agency different from other agencies?",
    answer:
      "We are a senior-only team. Every project is led by specialists with 5+ years of domain expertise — no juniors doing client work. We also guarantee measurable results and provide complete transparency on performance.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. All projects include a 30-day post-launch support period. We also offer monthly retainer packages for ongoing SEO, social media, ads management, and website maintenance.",
  },
  {
    question: "Can you handle SEO and paid ads together?",
    answer:
      "Absolutely — this is one of our most popular service combinations. We integrate SEO and paid media under a unified growth strategy, which avoids budget cannibalization and accelerates results.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes. We are happy to sign mutual NDAs before any discovery conversations. Client confidentiality is taken seriously and built into our standard agreements.",
  },
  {
    question: "What is your payment structure?",
    answer:
      "For project work: 50% at kickoff, 25% at design approval, 25% at launch. For monthly retainers: billed at the start of each month. We accept bank transfer, credit card, and major payment platforms.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "FAQ — Every Question Answered",
    description:
      "Honest answers to every question about working with Target Agency — pricing, timelines, process, results, and more.",
    locale,
    path: "/faq",
    keywords: [
      "digital agency FAQ",
      "how much does a website cost Turkey",
      "marketing agency pricing",
      "how long does web development take",
      "Target Agency questions",
    ],
  });
}

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        schema={[
          faqPageSchema(SCHEMA_FAQS),
          breadcrumbSchema([{ name: "Home", href: "" }, { name: "FAQ" }], locale),
        ]}
      />
      <PageHeader
        eyebrow="FAQ"
        title="Every question"
        titleAccent="answered honestly"
        description="We believe informed clients make better partners. Ask us anything — here are the questions we hear most."
        center
      />
      <FAQPageFull locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}

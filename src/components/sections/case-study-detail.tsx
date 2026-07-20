"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Target, Zap, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";
import type { CaseStudy } from "@/data/case-studies";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const detailedContent: Record<string, {
  challenge: string[];
  strategy: string[];
  execution: string[];
  outcome: string;
}> = {
  "lumina-fashion-ecommerce": {
    challenge: [
      "Lumina Fashion was generating revenue but leaving money on the table. Their 72% cart abandonment rate was a clear signal that the purchase journey was broken — not the product.",
      "The website was built 4 years ago on a generic Shopify theme. It looked dated, performed poorly on mobile (which accounted for 74% of their traffic), and their brand identity felt disconnected from their premium positioning.",
      "Competitors in the Gulf market were investing heavily in digital. Lumina needed to catch up, but they needed more than a redesign — they needed a complete commercial strategy.",
    ],
    strategy: [
      "We began with a full audit: heatmaps, session recordings, customer interviews. We found three core problems: confusing navigation, slow product images, and a checkout that required 9 steps.",
      "Brand strategy came first. Lumina's positioning was 'premium accessible' — they needed to look luxury without alienating their mid-market audience. We defined a new visual language: warm neutrals, editorial photography direction, refined typography.",
      "Commerce architecture followed: product taxonomy redesign, size guidance integration, a simplified 3-step checkout, and smart upsell logic triggered by cart behavior.",
    ],
    execution: [
      "10 weeks from kickoff to launch. Week 1–2: strategy and design system. Week 3–5: all design screens prototyped and approved. Week 6–10: Shopify Plus development with full QA.",
      "We built custom Shopify sections that gave Lumina's team complete editorial control without requiring developer help. All product images were optimized for sub-1-second load times.",
      "A/B testing was baked in from day one. The first two tests — product image size and checkout CTA copy — both produced statistically significant lift within the first week post-launch.",
    ],
    outcome: "Three months after launch, Lumina Fashion had its best quarter in company history. Revenue up 340%, conversion rate from 2.1% to 6.8%, and cart abandonment down from 72% to 28%. Mobile revenue grew 520% — the channel they'd been underserving for four years.",
  },
  "techvault-saas-growth": {
    challenge: [
      "TechVault had built genuinely impressive B2B payment infrastructure. The technology worked. The problem was that nobody could figure out how to use it.",
      "Activation rate — the percentage of signups who complete onboarding and perform their first transaction — was 14%. Industry standard is 35–45%. They were losing 86% of everyone who signed up.",
      "An investor pitch was in 8 weeks. They needed a product that looked and felt Series A-ready, not a working demo built by engineers for engineers.",
    ],
    strategy: [
      "We mapped every step of the current onboarding flow. It had 23 discrete steps. Several required API documentation open in a separate tab. Two required calling support.",
      "User research revealed that most users abandoned at step 7: bank verification. Not because the process was fundamentally broken, but because nobody explained why it was necessary or how long it would take.",
      "Our solution: reduce onboarding to 4 steps with progressive disclosure — show complexity only when needed. Reframe each step around the user's goal, not the system's requirement.",
    ],
    execution: [
      "We built a complete design system: 400+ components, dark and light modes, responsive across all breakpoints. This became the foundation for every screen in the product.",
      "The dashboard was redesigned around workflows, not features. Users see what matters for their current goal. Advanced features are there — they're just not in the way.",
      "The mobile app was rebuilt from scratch in React Native. The old app was a web view wrapped in a shell. The new one is native, fast, and biometric-authenticated.",
    ],
    outcome: "TechVault closed their Series A of $4.2M three weeks after the new product launched. Activation rate went from 14% to 52%. 50,000 users in the first 6 months post-launch. Daily active users up 410%. Support tickets down 65% — the best possible signal that the design was working.",
  },
  "alshamal-properties-launch": {
    challenge: [
      "AlShamal Properties was a new luxury property developer entering the crowded GCC market. They had no brand recognition, no digital presence, and a hard deadline: properties needed to be sold within 6 months to satisfy investor commitments.",
      "Their budget was significant but not unlimited. They needed demand generation that was targeted, efficient, and measurable. Traditional property marketing — billboards, print, exhibitions — wasn't going to cut it.",
    ],
    strategy: [
      "We started with audience definition. GCC luxury property buyers are a specific demographic: 35–55, high net worth, research-intensive. They use Google to compare; they use Instagram to aspire.",
      "Two-channel strategy: Google Search campaigns targeting high-intent queries ('luxury apartments Dubai', 'off-plan investment GCC') and Meta campaigns targeting lookalike audiences from comparable luxury brands.",
      "Landing pages for each campaign were A/B tested continuously. Every landing page had a single CTA: book a private showroom tour. No distractions, no competing goals.",
    ],
    execution: [
      "Week 1: Campaign architecture and landing page variants live. Week 2: Initial data, first optimizations. Week 4: CPL benchmarks established. Month 2: Scaling winning creative and audiences.",
      "We built a HubSpot integration that automatically scored leads based on form data and behavioral signals. Sales team only called qualified leads — their time wasn't wasted on tire-kickers.",
      "Monthly reporting with full funnel transparency: impressions → clicks → leads → showroom visits → sales. AlShamal knew exactly where every dollar was going.",
    ],
    outcome: "38 units sold in 6 months. Lead volume 12× higher than pre-campaign. Cost per lead down 68% from industry benchmarks. Showroom booking rate of 23% from qualified leads — well above the industry average of 8%. Campaign ROI: 18.4×.",
  },
  "mindedge-seo-turnaround": {
    challenge: [
      "MindEdge was producing excellent online education content but virtually nobody was finding it. 2,000 monthly organic visitors for a platform with 300+ courses is a distribution problem, not a product problem.",
      "Their previous SEO consisted of basic on-page optimization from 18 months ago. No technical audit had been done. The site had 847 crawl errors, 200+ broken links, and Core Web Vitals in the 'Poor' range.",
    ],
    strategy: [
      "Technical SEO foundation first. No point building content on a broken crawl architecture. We ran a full audit, prioritized fixes by impact, and spent month one purely on technical remediation.",
      "Keyword research revealed a significant opportunity: competition for head terms like 'online MBA' was dominated by established brands, but long-tail educational queries were largely uncontested.",
      "We built a content strategy around 28 pillar pages and 140+ supporting cluster articles, all mapped to search intent and connected by a robust internal linking structure.",
    ],
    execution: [
      "8-month execution with clear milestones: Technical foundation (M1), Content architecture (M2–M3), Content production (M3–M7), Link building (M4–M8), Reporting and optimization (ongoing).",
      "Content was produced by subject matter experts (MindEdge's faculty) and optimized by our team. Authentic expertise + SEO structure = content that ranks and converts.",
      "Local SEO component: MindEdge's Istanbul offices were optimized for local business searches, capturing students who prefer in-person consultation before enrolling.",
    ],
    outcome: "From 2,000 to 45,000 monthly organic visitors in 8 months — a 2,150% increase. Top 3 rankings for 140+ target keywords. Enrollment from organic search grew 65%. Page 1 rankings for 27 competitive head terms. Cost per enrolled student from organic is now 8× lower than from paid search.",
  },
};

const defaultContent = {
  challenge: [
    "The client came to us with a clear business challenge and a defined goal. The question wasn't whether change was needed — it was how to execute it with precision.",
  ],
  strategy: [
    "Research-first approach: we audited the current state, defined the target state, and built a roadmap connecting the two.",
  ],
  execution: [
    "Systematic execution with weekly client touchpoints, continuous measurement, and rapid iteration based on real data.",
  ],
  outcome: "The engagement delivered measurable results against every agreed KPI, and established the foundation for continued growth.",
};

interface CaseStudyDetailProps {
  caseStudy: CaseStudy;
  locale: Locale;
}

export function CaseStudyDetail({ caseStudy, locale }: CaseStudyDetailProps) {
  const content = detailedContent[caseStudy.slug] ?? defaultContent;
  const sections = [
    { icon: Target, label: "The Challenge", content: content.challenge, color: "text-red-400" },
    { icon: Zap, label: "The Strategy", content: content.strategy, color: "text-blue-400" },
    { icon: TrendingUp, label: "The Execution", content: content.execution, color: "text-emerald-400" },
  ];

  return (
    <>
      {/* Hero */}
      <section className={cn(
        "relative pt-32 pb-0 overflow-hidden bg-gradient-to-br",
        caseStudy.gradient,
        "to-zinc-900"
      )}>
        <div className="absolute inset-0 bg-[#0A0A0A]/70" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mb-10"
          >
            <Link
              href={`/${locale}/case-studies`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <ArrowLeft size={14} />
              Back to Case Studies
            </Link>
          </motion.div>

          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05, duration: 0.5, ease: EASE }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-sm">
                {caseStudy.industry}
              </span>
              <span className="text-xs text-muted-foreground">{caseStudy.year}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
              className="text-hero mb-6 text-balance"
            >
              {caseStudy.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
              className="text-subheading max-w-2xl"
            >
              {caseStudy.summary}
            </motion.p>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
            className="grid grid-cols-3 gap-4 pb-0"
          >
            {caseStudy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-5 rounded-t-2xl bg-surface-elevated border-t border-x border-white/8 backdrop-blur-sm text-center"
              >
                <div className="font-display font-bold text-2xl lg:text-3xl text-gold mb-1">{metric.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{metric.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="h-8 bg-gradient-to-b from-transparent to-[#0A0A0A] relative z-10" />
      </section>

      {/* Body */}
      <section className="section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main narrative */}
            <div className="lg:col-span-2 space-y-14">
              {sections.map(({ icon: Icon, label, content: paragraphs, color }) => (
                <div key={label}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={cn("w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center", color)}>
                      <Icon size={16} />
                    </div>
                    <h2 className="font-display font-bold text-xl">{label}</h2>
                  </div>
                  <div className="space-y-4 border-l border-white/6 pl-6">
                    {paragraphs.map((p, i) => (
                      <p key={i} className="text-base text-muted-foreground leading-relaxed">{p}</p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Outcome */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                    <BarChart3 size={16} />
                  </div>
                  <h2 className="font-display font-bold text-xl">The Outcome</h2>
                </div>
                <div className="p-6 rounded-2xl bg-surface border border-white/8">
                  <p className="text-base leading-relaxed">{content.outcome}</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-surface border border-white/8 sticky top-28">
                <h3 className="font-semibold text-sm mb-5 text-gold/80 uppercase tracking-wider">
                  Project Overview
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Client</div>
                    <div className="font-semibold">{caseStudy.client}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Industry</div>
                    <div className="font-semibold">{caseStudy.industry}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Year</div>
                    <div className="font-semibold">{caseStudy.year}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-2">Services</div>
                    <div className="flex flex-wrap gap-1.5">
                      {caseStudy.services.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-md text-[10px] bg-white/5 border border-white/8 text-muted-foreground"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="divider-gold my-5" />

                <Link
                  href={`/${locale}/contact`}
                  className="group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gold text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] hover:scale-[1.02] transition-all duration-300"
                >
                  Get Similar Results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

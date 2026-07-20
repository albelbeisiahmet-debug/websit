"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";
import type { PortfolioProject } from "@/data/portfolio";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type Project = PortfolioProject;

const projectDetails: Record<string, {
  challenge: string;
  solution: string;
  results: { metric: string; value: string }[];
  technologies: string[];
  duration: string;
  gallery: string[];
}> = {
  "lumina-fashion": {
    challenge: "Lumina Fashion had a dated website that wasn't converting. Mobile experience was an afterthought, checkout abandoned at 72%, and the brand felt disconnected from its premium positioning.",
    solution: "We rebuilt the entire digital presence from the ground up — new brand identity, new Shopify storefront, and a mobile-first customer journey optimized for high-intent shoppers.",
    results: [
      { metric: "Revenue", value: "+340%" },
      { metric: "Conversion Rate", value: "2.1% → 6.8%" },
      { metric: "Cart Abandonment", value: "72% → 28%" },
      { metric: "Mobile Revenue", value: "+520%" },
    ],
    technologies: ["Next.js", "Shopify Plus", "Tailwind CSS", "Algolia", "Klaviyo"],
    duration: "10 weeks",
    gallery: ["hero", "product", "checkout", "mobile"],
  },
  "techvault-saas": {
    challenge: "TechVault had a functional but ugly MVP. They needed a complete product redesign before their Series A pitch — in 8 weeks.",
    solution: "Design system first, then rapid implementation. We built a design language that felt enterprise-grade but consumer-friendly, then implemented every screen with full responsiveness.",
    results: [
      { metric: "User Signups", value: "50,000" },
      { metric: "Trial to Paid", value: "+180%" },
      { metric: "Support Tickets", value: "-65%" },
      { metric: "Series A Raised", value: "$4.2M" },
    ],
    technologies: ["React", "TypeScript", "Figma", "Node.js", "PostgreSQL"],
    duration: "8 weeks",
    gallery: ["dashboard", "onboarding", "settings", "mobile"],
  },
  "alshamal-properties": {
    challenge: "AlShamal was entering the highly competitive GCC luxury property market with no existing digital presence and a tight 6-month launch window.",
    solution: "We built a demand generation engine: targeted Google and Meta campaigns, SEO-optimized website, and automated CRM workflows to capture and nurture every lead.",
    results: [
      { metric: "Qualified Leads", value: "12× increase" },
      { metric: "Cost Per Lead", value: "-68%" },
      { metric: "Showroom Bookings", value: "+340%" },
      { metric: "Sales in 6 Months", value: "38 Units" },
    ],
    technologies: ["Google Ads", "Meta Ads", "HubSpot", "Next.js", "Analytics"],
    duration: "Ongoing (6 months+)",
    gallery: ["ads", "landing", "crm", "analytics"],
  },
  "payflow-fintech": {
    challenge: "PayFlow had built robust payment technology but their product experience was scaring users away. Activation rate was 14% — far below the 40%+ industry benchmark.",
    solution: "Complete UX overhaul: simplified onboarding from 23 steps to 4, redesigned dashboard with progressive disclosure, and mobile app rebuilt from scratch.",
    results: [
      { metric: "Activation Rate", value: "14% → 52%" },
      { metric: "Adoption", value: "+280%" },
      { metric: "Daily Active Users", value: "+410%" },
      { metric: "Churn Rate", value: "-70%" },
    ],
    technologies: ["React Native", "TypeScript", "Figma", "Node.js", "AWS"],
    duration: "12 weeks",
    gallery: ["onboarding", "dashboard", "transactions", "mobile"],
  },
};

const defaultDetails = {
  challenge: "The client came to us with a clear goal but needed help defining the right strategy, then executing it flawlessly.",
  solution: "We developed a comprehensive strategy aligned with the client's business goals, then executed with precision across every touchpoint.",
  results: [
    { metric: "Primary KPI", value: "+200%" },
    { metric: "Secondary KPI", value: "+150%" },
    { metric: "Retention", value: "98%" },
    { metric: "ROI", value: "4.5×" },
  ],
  technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  duration: "8–12 weeks",
  gallery: ["hero", "detail", "mobile", "results"],
};

interface PortfolioDetailProps {
  project: Project;
  locale: Locale;
}

export function PortfolioDetail({ project, locale }: PortfolioDetailProps) {
  const details = projectDetails[project.slug] ?? defaultDetails;

  return (
    <>
      {/* Hero */}
      <section className={cn(
        "relative pt-32 pb-0 overflow-hidden bg-gradient-to-br",
        project.gradient
      )}>
        <div className="absolute inset-0 bg-[#0A0A0A]/70" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mb-8"
          >
            <Link
              href={`/${locale}/portfolio`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <ArrowLeft size={14} />
              Back to Portfolio
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05, duration: 0.5, ease: EASE }}
                className="inline-flex items-center gap-2 mb-6"
              >
                <span className="h-px w-8 bg-gold/50" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {project.category}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
                className="text-hero mb-4"
              >
                {project.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
                className="text-subheading max-w-xl"
              >
                {project.description}
              </motion.p>
            </div>

            {/* Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
              className="grid grid-cols-2 gap-4"
            >
              {details.results.map((r) => (
                <div
                  key={r.metric}
                  className="p-5 rounded-2xl bg-white/5 border border-white/8 backdrop-blur-sm"
                >
                  <div className="font-display font-bold text-2xl text-gold mb-1">{r.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{r.metric}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient fade to body */}
        <div className="h-16 bg-gradient-to-b from-transparent to-[#0A0A0A] relative z-10" />
      </section>

      {/* Body */}
      <section className="section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Challenge */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-px w-8 bg-gold/50" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">The Challenge</span>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">{details.challenge}</p>
              </div>

              {/* Solution */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-px w-8 bg-gold/50" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Our Solution</span>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">{details.solution}</p>
              </div>

              {/* Mock gallery */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="h-px w-8 bg-gold/50" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Visual Work</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {details.gallery.map((item, i) => (
                    <div
                      key={item}
                      className={cn(
                        "rounded-xl overflow-hidden",
                        i === 0 ? "col-span-2 h-56" : "h-36",
                        `bg-gradient-to-br ${project.gradient}`
                      )}
                    >
                      <div className="w-full h-full bg-black/30 flex items-center justify-center">
                        <span className="text-xs text-white/30 uppercase tracking-widest">{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project info */}
              <div className="p-6 rounded-2xl bg-surface border border-white/8">
                <h3 className="font-semibold text-sm mb-4 text-gold/80 uppercase tracking-wider">
                  Project Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Service</div>
                    <div className="text-sm font-medium">{project.service}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Industry</div>
                    <div className="text-sm font-medium">{project.category}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Year</div>
                    <div className="text-sm font-medium">{project.year}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Duration</div>
                    <div className="text-sm font-medium">{details.duration}</div>
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div className="p-6 rounded-2xl bg-surface border border-white/8">
                <h3 className="font-semibold text-sm mb-4 text-gold/80 uppercase tracking-wider">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {details.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs bg-white/5 border border-white/8 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link
                href={`/${locale}/contact`}
                className="group flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-gold text-black font-semibold text-sm hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.02] transition-all duration-300"
              >
                Start a Similar Project
                <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

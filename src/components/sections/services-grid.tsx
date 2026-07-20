"use client";

import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const servicesDetailed = [
  {
    key: "webDev",
    href: "/services/web-development",
    gradient: "from-amber-950/30 to-zinc-900",
    features: [
      "Next.js & React Applications",
      "E-Commerce Platforms",
      "Progressive Web Apps",
      "Performance Optimization",
      "API Integration",
      "CMS & Admin Systems",
    ],
  },
  {
    key: "branding",
    href: "/services/branding",
    gradient: "from-violet-950/30 to-zinc-900",
    features: [
      "Brand Strategy & Positioning",
      "Logo & Visual Identity",
      "Brand Guidelines",
      "Marketing Collateral",
      "Packaging Design",
      "Brand Audit & Refresh",
    ],
  },
  {
    key: "digitalMarketing",
    href: "/services/digital-marketing",
    gradient: "from-blue-950/30 to-zinc-900",
    features: [
      "Performance Marketing (PPC)",
      "Email Marketing Campaigns",
      "Conversion Rate Optimization",
      "Analytics & Reporting",
      "Funnel Design & Strategy",
      "Paid Social Advertising",
    ],
  },
  {
    key: "socialMedia",
    href: "/services/social-media",
    gradient: "from-rose-950/30 to-zinc-900",
    features: [
      "Content Strategy & Calendar",
      "Instagram & TikTok Management",
      "Community Engagement",
      "Influencer Partnerships",
      "Social Ad Campaigns",
      "Monthly Performance Reports",
    ],
  },
  {
    key: "aiSolutions",
    href: "/ai-solutions",
    gradient: "from-emerald-950/30 to-zinc-900",
    features: [
      "AI Marketing Advisor (Claude)",
      "Automated Lead Qualification",
      "AI Content Generation",
      "Intelligent Chat Assistants",
      "Predictive Analytics",
      "AI-Powered Website Analysis",
    ],
  },
  {
    key: "seo",
    href: "/services/seo",
    gradient: "from-cyan-950/30 to-zinc-900",
    features: [
      "Technical SEO Audit",
      "Keyword Research & Strategy",
      "On-Page Optimization",
      "Link Building",
      "Local SEO",
      "Monthly Ranking Reports",
    ],
  },
];

interface ServicesGridProps {
  locale: Locale;
}

export function ServicesGrid({ locale }: ServicesGridProps) {
  const t = useTranslations("services");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-y" aria-label="Services list">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesDetailed.map((service, i) => (
            <motion.div
              key={service.key}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.08,
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative rounded-2xl overflow-hidden border border-white/6 hover:border-gold/20 transition-all duration-300 flex flex-col"
            >
              {/* Gradient header */}
              <div className={cn("relative h-32 bg-gradient-to-br flex items-end p-6", service.gradient)}>
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <h3 className="font-display font-bold text-xl text-foreground relative z-10">
                  {t(`${service.key}.title` as any)}
                </h3>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-6 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {t(`${service.key}.description` as any)}
                </p>

                {/* Feature list */}
                <ul className="space-y-2 flex-1 mb-6">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2
                        size={14}
                        className="text-gold/60 mt-0.5 flex-shrink-0"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={`/${locale}${service.href}`}
                  className={cn(
                    "inline-flex items-center gap-1.5 text-sm font-medium",
                    "text-gold/60 group-hover:text-gold transition-colors duration-200"
                  )}
                >
                  {t("learnMore")}
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

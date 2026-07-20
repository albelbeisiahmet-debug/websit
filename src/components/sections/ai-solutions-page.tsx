"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Bot, BarChart3, Search, Sparkles, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const aiFeatures = [
  {
    icon: Brain,
    title: "AI Marketing Advisor",
    description:
      "Get personalised marketing strategy recommendations powered by Claude. Ask anything — from campaign ideas to budget allocation.",
    badge: "Powered by Claude",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Assistant",
    description:
      "A 24/7 intelligent chat assistant trained on your brand and services. Qualifies leads and books meetings while you sleep.",
    badge: "Always On",
  },
  {
    icon: Sparkles,
    title: "AI Quote Generator",
    description:
      "Receive instant, accurate project quotes based on your requirements. No more waiting days for proposals.",
    badge: "Instant",
  },
  {
    icon: Search,
    title: "AI Website Analyzer",
    description:
      "Deep SEO and performance analysis of your website with AI-powered recommendations prioritized by impact.",
    badge: "Actionable Insights",
  },
  {
    icon: Bot,
    title: "Marketing Automation",
    description:
      "Intelligent workflows that nurture leads, segment audiences, and trigger personalized campaigns automatically.",
    badge: "Automated",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description:
      "AI-driven forecasting to predict campaign performance, customer lifetime value, and churn risk.",
    badge: "Data-Driven",
  },
];

interface AISolutionsPageProps {
  locale: Locale;
}

export function AISolutionsPage({ locale }: AISolutionsPageProps) {
  const featuresRef = useRef<HTMLElement>(null);
  const inView = useInView(featuresRef, { once: true, margin: "-10%" });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden" aria-label="AI Solutions hero">
        <div className="absolute inset-0 bg-[#0A0A0A]" />
        {/* Animated gradient */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-gold/4 blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="h-px w-8 bg-gold/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                AI Solutions
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Beta
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-hero mb-6 text-balance"
            >
              Marketing Intelligence,{" "}
              <span className="text-gradient-gold">Powered by AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-subheading max-w-2xl text-balance mb-8"
            >
              We combine human creativity with cutting-edge AI to deliver smarter campaigns, faster insights, and measurable competitive advantages.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/${locale}/contact`}
                className={cn(
                  "group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full",
                  "bg-gold text-black font-semibold text-sm",
                  "hover:shadow-[0_0_32px_rgba(212,175,55,0.4)] hover:scale-[1.03]",
                  "transition-all duration-300"
                )}
              >
                Explore AI Features
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section ref={featuresRef} className="section-y" aria-label="AI feature list">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-gold/40" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Our AI Tools
              </span>
            </div>
            <h2 className="text-display max-w-2xl">
              Six ways AI supercharges your marketing
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {aiFeatures.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.09,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group p-6 rounded-2xl bg-surface border border-white/6 hover:border-gold/20 hover:bg-surface-elevated transition-all duration-300 flex flex-col gap-4"
              >
                {/* Icon + badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gold/8 border border-gold/12 flex items-center justify-center group-hover:bg-gold/14 group-hover:border-gold/22 transition-all duration-300">
                    <feat.icon size={20} className="text-gold" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-gold/6 text-gold/70 border border-gold/12 whitespace-nowrap">
                    {feat.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-base mb-2 group-hover:text-gold transition-colors duration-200">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

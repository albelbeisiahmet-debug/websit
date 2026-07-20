"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const industries = [
  {
    name: "E-Commerce & Retail",
    stat: "340%",
    statLabel: "avg. revenue increase",
    icon: "◈",
    color: "from-amber-500/8 to-transparent",
  },
  {
    name: "Real Estate & Construction",
    stat: "12×",
    statLabel: "lead generation lift",
    icon: "◆",
    color: "from-blue-500/8 to-transparent",
  },
  {
    name: "Healthcare & Wellness",
    stat: "85+",
    statLabel: "clinic & practice clients",
    icon: "◉",
    color: "from-emerald-500/8 to-transparent",
  },
  {
    name: "Technology & SaaS",
    stat: "50k",
    statLabel: "users acquired for clients",
    icon: "⬡",
    color: "from-violet-500/8 to-transparent",
  },
  {
    name: "Food & Beverage",
    stat: "190%",
    statLabel: "online order increase",
    icon: "◈",
    color: "from-orange-500/8 to-transparent",
  },
  {
    name: "Fashion & Lifestyle",
    stat: "4.2M",
    statLabel: "social impressions/month",
    icon: "◆",
    color: "from-rose-500/8 to-transparent",
  },
  {
    name: "Financial Services",
    stat: "AAA",
    statLabel: "compliance-ready",
    icon: "◉",
    color: "from-cyan-500/8 to-transparent",
  },
  {
    name: "Education & Training",
    stat: "65%",
    statLabel: "enrollment increase",
    icon: "⬡",
    color: "from-yellow-500/8 to-transparent",
  },
  {
    name: "Tourism & Hospitality",
    stat: "3.8×",
    statLabel: "booking rate lift",
    icon: "◈",
    color: "from-teal-500/8 to-transparent",
  },
  {
    name: "Professional Services",
    stat: "98%",
    statLabel: "client retention",
    icon: "◆",
    color: "from-indigo-500/8 to-transparent",
  },
];

export function IndustriesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-y relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/3 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-gold/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Industries
              </span>
            </div>
            <h2 className="text-display text-balance max-w-xl">
              Deep expertise across{" "}
              <span className="text-gradient-gold">every major sector</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: EASE }}
            className="text-sm text-muted-foreground max-w-sm leading-relaxed lg:text-right"
          >
            Each industry has unique dynamics, buying patterns, and competitive landscapes. We bring sector-specific knowledge to every engagement.
          </motion.p>
        </div>

        {/* Industry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.05, duration: 0.55, ease: EASE }}
              className={cn(
                "group relative overflow-hidden rounded-xl p-5 border border-white/6",
                "hover:border-gold/20 transition-all duration-300 cursor-default"
              )}
            >
              {/* Background gradient */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  industry.color
                )}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className="text-gold/30 group-hover:text-gold/60 transition-colors duration-300 text-2xl mb-3 leading-none">
                  {industry.icon}
                </div>

                {/* Name */}
                <h3 className="font-semibold text-sm mb-4 leading-tight group-hover:text-gold transition-colors duration-200">
                  {industry.name}
                </h3>

                {/* Stat */}
                <div className="border-t border-white/6 pt-3">
                  <div className="font-display font-bold text-xl text-gold/70 group-hover:text-gold transition-colors duration-200">
                    {industry.stat}
                  </div>
                  <div className="text-[10px] text-muted-foreground/60 mt-0.5">
                    {industry.statLabel}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

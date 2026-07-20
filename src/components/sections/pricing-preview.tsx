"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const plans = [
  {
    name: "Starter",
    priceMonthly: "2,500",
    priceAnnual: "2,000",
    description: "Perfect for growing businesses ready to establish a serious digital presence.",
    features: [
      "Brand identity design",
      "5-page website",
      "Basic SEO setup",
      "Social media strategy",
      "Monthly performance report",
    ],
    cta: "Get Started",
    popular: false,
    highlight: false,
  },
  {
    name: "Growth",
    priceMonthly: "5,500",
    priceAnnual: "4,400",
    description: "For ambitious brands that want to dominate their category and scale fast.",
    features: [
      "Everything in Starter",
      "Custom web application",
      "Full digital marketing",
      "Content creation (8 pieces/mo)",
      "Paid advertising management",
      "AI analytics dashboard",
    ],
    cta: "Start Growing",
    popular: true,
    highlight: true,
  },
  {
    name: "Enterprise",
    priceMonthly: "Custom",
    priceAnnual: "Custom",
    description: "Tailored for market leaders requiring a full-stack digital transformation.",
    features: [
      "Everything in Growth",
      "Dedicated account team",
      "Custom AI solutions",
      "Priority 24/7 support",
      "Board-level reporting",
      "Multi-market campaigns",
    ],
    cta: "Talk to Us",
    popular: false,
    highlight: false,
  },
];

export function PricingPreview({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [annual, setAnnual] = useState(false);

  return (
    <section ref={ref} className="section-y relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-gold/4 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <span className="h-px w-8 bg-gold/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Pricing
              </span>
              <span className="h-px w-8 bg-gold/50" />
            </div>
            <h2 className="text-display text-balance mb-4">
              Transparent pricing,{" "}
              <span className="text-gradient-gold">exceptional returns</span>
            </h2>
            <p className="text-subheading mb-8">
              No hidden fees, no ambiguous retainers. Clear deliverables, clear pricing.
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-3 p-1 bg-surface rounded-full border border-white/8">
              <button
                onClick={() => setAnnual(false)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  !annual ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2",
                  annual ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground"
                )}
              >
                Annual
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                  -20%
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.7, ease: EASE }}
              className={cn(
                "relative group rounded-2xl p-7 border transition-all duration-300",
                plan.highlight
                  ? "bg-surface border-gold/25 shadow-[0_0_60px_rgba(212,175,55,0.08)] hover:shadow-[0_0_80px_rgba(212,175,55,0.15)]"
                  : "bg-surface/50 border-white/6 hover:border-white/12 hover:bg-surface"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold text-black text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                  Most Popular
                </div>
              )}

              {/* Plan name */}
              <div className="text-xs font-bold uppercase tracking-[0.15em] text-gold/70 mb-3">
                {plan.name}
              </div>

              {/* Price */}
              <div className="flex items-end gap-1 mb-3">
                {plan.priceMonthly === "Custom" ? (
                  <span className="font-display font-bold text-3xl">Custom</span>
                ) : (
                  <>
                    <span className="text-lg text-muted-foreground self-start mt-1.5">$</span>
                    <span className="font-display font-bold text-4xl leading-none">
                      {annual ? plan.priceAnnual : plan.priceMonthly}
                    </span>
                    <span className="text-muted-foreground text-sm mb-0.5">/mo</span>
                  </>
                )}
              </div>

              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-2.5 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check size={14} className="text-gold mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={`/${locale}/pricing`}
                className={cn(
                  "group/btn flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300",
                  plan.highlight
                    ? "bg-gold text-black hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.02]"
                    : "border border-white/10 text-foreground hover:border-gold/30 hover:bg-surface-elevated"
                )}
              >
                {plan.cta}
                <ArrowRight size={14} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View full pricing link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href={`/${locale}/pricing`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors duration-200"
          >
            View full pricing and feature comparison
            <ArrowRight size={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

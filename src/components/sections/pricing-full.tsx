"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Check, X, ArrowRight, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const plans = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For growing businesses",
    priceMonthly: 2500,
    priceAnnual: 2000,
    description: "Everything you need to establish a professional digital presence and start generating leads.",
    popular: false,
    highlight: false,
    features: {
      "Brand Identity Design": true,
      "5-Page Website": true,
      "Basic SEO Setup": true,
      "Social Media Strategy": true,
      "Monthly Report": true,
      "Full Digital Marketing": false,
      "Content Creation": false,
      "Paid Advertising": false,
      "AI Analytics Dashboard": false,
      "Custom Web Application": false,
      "Dedicated Account Team": false,
      "24/7 Priority Support": false,
      "Multi-market Campaigns": false,
      "Board-level Reporting": false,
      "Custom AI Solutions": false,
    },
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For ambitious brands",
    priceMonthly: 5500,
    priceAnnual: 4400,
    description: "A complete growth engine: strategy, execution, and optimization across all digital channels.",
    popular: true,
    highlight: true,
    features: {
      "Brand Identity Design": true,
      "5-Page Website": true,
      "Basic SEO Setup": true,
      "Social Media Strategy": true,
      "Monthly Report": true,
      "Full Digital Marketing": true,
      "Content Creation": true,
      "Paid Advertising": true,
      "AI Analytics Dashboard": true,
      "Custom Web Application": true,
      "Dedicated Account Team": false,
      "24/7 Priority Support": false,
      "Multi-market Campaigns": false,
      "Board-level Reporting": false,
      "Custom AI Solutions": false,
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For market leaders",
    priceMonthly: null,
    priceAnnual: null,
    description: "Tailored engagement for established businesses requiring dedicated resources and custom solutions.",
    popular: false,
    highlight: false,
    features: {
      "Brand Identity Design": true,
      "5-Page Website": true,
      "Basic SEO Setup": true,
      "Social Media Strategy": true,
      "Monthly Report": true,
      "Full Digital Marketing": true,
      "Content Creation": true,
      "Paid Advertising": true,
      "AI Analytics Dashboard": true,
      "Custom Web Application": true,
      "Dedicated Account Team": true,
      "24/7 Priority Support": true,
      "Multi-market Campaigns": true,
      "Board-level Reporting": true,
      "Custom AI Solutions": true,
    },
  },
];

const allFeatures = Object.keys(plans[0].features);

const addons = [
  { name: "Additional Website Pages", price: "From $200/page" },
  { name: "Video Production (30-sec)", price: "From $800" },
  { name: "Photography Session", price: "From $600" },
  { name: "Email Marketing Setup", price: "From $500/mo" },
  { name: "Google Ads Management", price: "15% of ad spend" },
  { name: "TikTok Ads Management", price: "15% of ad spend" },
];

const faqItems = [
  {
    q: "Can I change plans after I start?",
    a: "Yes. You can upgrade at any time and we'll apply a prorated credit for the remainder of your current billing period. Downgrades take effect at the next billing cycle.",
  },
  {
    q: "Is there a setup fee?",
    a: "No setup fees. The price you see is the price you pay. For Enterprise engagements, we work through a Statement of Work that covers everything.",
  },
  {
    q: "What does 'content creation' include?",
    a: "8 pieces of branded content per month: a combination of social media graphics, short-form video, blog articles, and email campaigns — based on your channel strategy.",
  },
  {
    q: "How are paid advertising budgets handled?",
    a: "Ad spend is separate from our management fee. You control your own ad accounts and set your own budget. We charge 15% of ad spend for management, with a minimum of $500/month.",
  },
  {
    q: "Do you work with startups that can't afford these rates?",
    a: "We offer a startup program for pre-seed and seed-stage companies. Contact us to discuss a custom arrangement that fits your current stage.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/6">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-start justify-between gap-4 w-full py-5 text-left group"
      >
        <span className={cn("font-medium text-sm transition-colors", open ? "text-gold" : "group-hover:text-gold")}>
          {q}
        </span>
        <span className="flex-shrink-0 mt-0.5">
          {open ? <Minus size={14} className="text-gold" /> : <Plus size={14} className="text-muted-foreground" />}
        </span>
      </button>
      {open && (
        <p className="text-sm text-muted-foreground leading-relaxed pb-5">{a}</p>
      )}
    </div>
  );
}

export function PricingFull({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });
  const [annual, setAnnual] = useState(false);

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-3 p-1 bg-surface rounded-full border border-white/8">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                !annual ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                annual ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 + i * 0.1, duration: 0.65, ease: EASE }}
              className={cn(
                "relative group rounded-2xl p-7 border transition-all duration-300",
                plan.highlight
                  ? "bg-surface border-gold/25 shadow-[0_0_60px_rgba(212,175,55,0.08)]"
                  : "bg-surface/60 border-white/6 hover:border-white/12 hover:bg-surface"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold text-black text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <div className="text-xs font-bold uppercase tracking-[0.15em] text-gold/70 mb-1">{plan.name}</div>
              <div className="text-xs text-muted-foreground mb-5">{plan.tagline}</div>

              <div className="flex items-end gap-1 mb-3">
                {plan.priceMonthly === null ? (
                  <span className="font-display font-bold text-4xl">Custom</span>
                ) : (
                  <>
                    <span className="text-base text-muted-foreground self-start mt-2">$</span>
                    <span className="font-display font-bold text-4xl leading-none">
                      {annual ? plan.priceAnnual?.toLocaleString() : plan.priceMonthly?.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground text-sm mb-0.5">/mo</span>
                  </>
                )}
              </div>

              {annual && plan.priceMonthly && (
                <div className="text-xs text-emerald-400 mb-3">
                  Save ${((plan.priceMonthly - (plan.priceAnnual ?? 0)) * 12).toLocaleString()}/year
                </div>
              )}

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{plan.description}</p>

              <Link
                href={plan.id === "enterprise" ? `/${locale}/contact` : `/${locale}/book-meeting`}
                className={cn(
                  "group/btn flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 mb-6",
                  plan.highlight
                    ? "bg-gold text-black hover:shadow-[0_0_28px_rgba(212,175,55,0.35)] hover:scale-[1.02]"
                    : "border border-white/12 text-foreground hover:border-gold/30 hover:bg-surface-elevated"
                )}
              >
                {plan.id === "enterprise" ? "Contact Sales" : "Get Started"}
                <ArrowRight size={14} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </Link>

              <div className="space-y-2.5">
                {allFeatures.slice(0, 7).map((feature) => {
                  const included = plan.features[feature as keyof typeof plan.features];
                  return (
                    <div key={feature} className="flex items-center gap-2.5">
                      {included ? (
                        <Check size={13} className="text-gold flex-shrink-0" />
                      ) : (
                        <X size={13} className="text-white/15 flex-shrink-0" />
                      )}
                      <span className={cn("text-sm", included ? "text-muted-foreground" : "text-white/25")}>
                        {feature}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full feature comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-xl mb-6">Full Feature Comparison</h2>
          <div className="rounded-2xl border border-white/8 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/8">
                    <th className="text-left p-4 text-sm font-semibold text-muted-foreground min-w-[200px]">Feature</th>
                    {plans.map((p) => (
                      <th key={p.id} className="p-4 text-center text-sm font-semibold min-w-[120px]">
                        <span className={p.highlight ? "text-gold" : "text-foreground"}>{p.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allFeatures.map((feature, i) => (
                    <tr key={feature} className={cn("border-b border-white/6", i % 2 === 0 ? "bg-white/[0.01]" : "")}>
                      <td className="p-4 text-sm text-muted-foreground">{feature}</td>
                      {plans.map((p) => {
                        const inc = p.features[feature as keyof typeof p.features];
                        return (
                          <td key={p.id} className="p-4 text-center">
                            {inc ? (
                              <Check size={15} className="text-gold mx-auto" />
                            ) : (
                              <X size={14} className="text-white/15 mx-auto" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-xl mb-6">Add-On Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="flex items-center justify-between p-4 rounded-xl border border-white/6 bg-surface/50 hover:border-white/12 hover:bg-surface transition-all duration-200"
              >
                <span className="text-sm font-medium">{addon.name}</span>
                <span className="text-xs text-gold font-semibold">{addon.price}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
        >
          <h2 className="font-display font-bold text-xl mb-6">Frequently Asked Questions</h2>
          <div className="max-w-3xl">
            {faqItems.map((item) => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

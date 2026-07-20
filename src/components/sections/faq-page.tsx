"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const faqCategories = [
  {
    id: "working",
    label: "Working with Us",
    items: [
      {
        q: "How long does a typical project take?",
        a: "It depends on scope. A brand identity project typically takes 4–6 weeks. A full website build runs 8–12 weeks. A comprehensive digital marketing strategy takes 2 weeks to develop, then we're in continuous execution. We'll give you a precise timeline before anything begins.",
      },
      {
        q: "How do you communicate throughout the project?",
        a: "Weekly status calls, a shared project dashboard where you can see progress in real time, and a direct Slack channel with your account manager. You'll never wonder what's happening — the question is how much visibility you want.",
      },
      {
        q: "Can I start with a small project and scale up?",
        a: "Yes. Many of our longest-standing clients started with a single service and gradually expanded as the relationship grew. We structure our engagements to be easy to start and easy to grow.",
      },
      {
        q: "What if I'm not happy with the work?",
        a: "We have a clear revision policy: 2 rounds of revisions are included in every deliverable. If we're still misaligned after revisions, we'll schedule a working session to get aligned before continuing. We've never had a client leave unsatisfied, but if that changed, we'd make it right.",
      },
    ],
  },
  {
    id: "services",
    label: "Our Services",
    items: [
      {
        q: "Do you build websites on specific platforms?",
        a: "We build primarily on Next.js for performance-critical applications, Shopify Plus for e-commerce, and WordPress for content-heavy sites. We always recommend the platform that's right for your use case, not the one we're most comfortable with.",
      },
      {
        q: "Can you manage our existing Google Ads or Meta campaigns?",
        a: "Yes. We can take over management of existing campaigns. We typically run a full audit in week 1 and present a findings report before making any changes. We won't inherit bad account structure without fixing it first.",
      },
      {
        q: "Do you handle photography and video production?",
        a: "Yes. We have in-house photographers and videographers in Istanbul and Dubai, and a network of trusted production partners across the GCC. Photography and video packages are available as add-ons to any retainer.",
      },
      {
        q: "Do you create content in Arabic?",
        a: "Yes. We have native Arabic speakers on our team and produce content in Arabic for social media, websites, and paid advertising. RTL design and culturally appropriate messaging are standard, not afterthoughts.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & Contracts",
    items: [
      {
        q: "Is there a minimum contract length?",
        a: "For retainer services (digital marketing, social media, SEO), we require a 3-month minimum. Project work (websites, branding) is scoped and priced per project with no ongoing commitment. Enterprise engagements are governed by Statements of Work.",
      },
      {
        q: "Are ad budgets included in your fees?",
        a: "No. Ad spend is separate and paid directly to the platforms (Google, Meta, TikTok). Our fee covers strategy, campaign management, and optimization. This keeps things clean — you always know exactly where your money is going.",
      },
      {
        q: "Do you offer payment plans?",
        a: "Yes. Project work is typically 40% on kickoff, 30% at design approval, 30% on delivery. Retainers are billed monthly. We can discuss custom payment schedules for larger engagements.",
      },
      {
        q: "Is there a discount for long-term commitments?",
        a: "Annual billing on retainer services is 20% less than month-to-month. For engagements over $10,000/month, we're happy to discuss a custom pricing structure.",
      },
    ],
  },
  {
    id: "results",
    label: "Results & Reporting",
    items: [
      {
        q: "How quickly will I see results?",
        a: "For paid advertising: results within 2–4 weeks (some optimization required). For SEO: meaningful traffic movement in 3–6 months (and significant results by month 9–12). For branding and web: qualitative impact is immediate; commercial impact depends on many factors beyond our control.",
      },
      {
        q: "What metrics do you report on?",
        a: "We agree on KPIs before we start, and we report on them — not on vanity metrics. If revenue growth is the goal, we report on revenue growth. If lead volume is the goal, we report on lead volume. Monthly reports include context, not just numbers.",
      },
      {
        q: "Do you guarantee results?",
        a: "We guarantee our effort and process. We don't guarantee specific numbers — no honest agency does. What we will do: set realistic benchmarks based on data, report transparently, and keep optimizing until we hit them.",
      },
    ],
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: EASE }}
      className={cn("border-b transition-colors duration-200", open ? "border-gold/15" : "border-white/6")}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-start justify-between gap-4 w-full py-5 text-left group"
        aria-expanded={open}
      >
        <span className={cn("font-medium text-sm leading-relaxed transition-colors duration-200", open ? "text-gold" : "group-hover:text-gold")}>
          {q}
        </span>
        <span className={cn(
          "flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center mt-0.5 transition-all duration-200",
          open ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-muted-foreground"
        )}>
          {open ? <Minus size={11} /> : <Plus size={11} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="text-sm text-muted-foreground leading-relaxed pb-5 max-w-2xl">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQPageFull({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("working");

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* Category sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-1">
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    activeCategory === cat.id
                      ? "bg-gold/10 text-gold border border-gold/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/4"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ items */}
          <div className="lg:col-span-3">
            {faqCategories
              .filter((c) => c.id === activeCategory)
              .map((cat) => (
                <div key={cat.id}>
                  <h2 className="font-display font-bold text-xl mb-6 text-balance">{cat.label}</h2>
                  {cat.items.map((item, i) => (
                    <FAQItem key={item.q} q={item.q} a={item.a} index={i} />
                  ))}
                </div>
              ))}

            {/* Still have questions */}
            <div className="mt-10 p-6 rounded-2xl bg-surface border border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <div className="font-semibold mb-1">Still have questions?</div>
                <p className="text-sm text-muted-foreground">Our team replies within 24 hours.</p>
              </div>
              <Link
                href={`/${locale}/contact`}
                className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-gold text-black font-semibold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:scale-[1.02] transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

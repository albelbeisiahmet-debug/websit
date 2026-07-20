"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A brand identity project typically takes 4–6 weeks. A full website build runs 8–12 weeks. A comprehensive digital marketing strategy takes 2 weeks to develop, then we're in continuous execution. We'll give you a precise timeline before anything begins.",
  },
  {
    q: "What makes Target Agency different from other agencies?",
    a: "Three things: we specialize in the Middle East and Turkish markets so we understand your audience deeply; we're obsessive about measurable results (not vanity metrics); and we build long-term partnerships rather than transactional engagements. Our 98% client retention rate says it better than we can.",
  },
  {
    q: "Do you work with businesses outside Turkey?",
    a: "Absolutely. We work with clients across the GCC, Levant, North Africa, and Europe. Our team is multilingual (Turkish, English, Arabic) and our campaigns are designed to work across cultural contexts.",
  },
  {
    q: "What's included in your monthly retainers?",
    a: "Every retainer includes a dedicated account manager, weekly status calls, monthly performance reports with real KPI tracking, and a clear deliverable list. There are no mystery boxes — you know exactly what you're getting before you sign.",
  },
  {
    q: "Can I start with a small project and scale up?",
    a: "Yes. Many of our longest-standing clients started with a single service and gradually expanded as the relationship grew. We structure our engagements to be easy to start and easy to grow.",
  },
];

function FAQItem({ faq, index, inView }: { faq: typeof faqs[0]; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.55, ease: EASE }}
      className={cn(
        "border-b border-white/6 transition-colors duration-200",
        open && "border-gold/15"
      )}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-start justify-between gap-4 w-full py-5 text-left group"
        aria-expanded={open}
      >
        <span className={cn(
          "font-medium text-base transition-colors duration-200",
          open ? "text-gold" : "text-foreground group-hover:text-gold"
        )}>
          {faq.q}
        </span>
        <span className={cn(
          "flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center mt-0.5 transition-all duration-200",
          open
            ? "border-gold/40 bg-gold/10 text-gold"
            : "border-white/10 text-muted-foreground group-hover:border-gold/25 group-hover:text-gold"
        )}>
          {open ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="text-sm text-muted-foreground leading-relaxed pb-5 max-w-3xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQPreviewSection({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-y relative overflow-hidden bg-surface/20">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE }}
              className="sticky top-28"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="h-px w-8 bg-gold/50" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  FAQ
                </span>
              </div>
              <h2 className="text-display text-balance mb-5">
                Questions we{" "}
                <span className="text-gradient-gold">hear most</span>
              </h2>
              <p className="text-subheading mb-8">
                Honest answers to the questions every serious prospect should ask before choosing an agency.
              </p>
              <Link
                href={`/${locale}/faq`}
                className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light transition-colors duration-200"
              >
                View all FAQ <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>

          {/* Right — Accordion */}
          <div className="lg:col-span-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

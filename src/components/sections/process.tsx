"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const steps = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Weeks 1–2",
    description:
      "We immerse ourselves in your business, market, and competitors. Stakeholder interviews, audience research, and competitive analysis — we map the full landscape before making any creative decisions.",
    deliverables: ["Brand Audit", "Market Analysis", "Strategy Brief"],
  },
  {
    number: "02",
    title: "Strategy",
    subtitle: "Weeks 3–4",
    description:
      "Insights become a clear strategy: brand positioning, channel mix, content framework, and KPIs. Every decision has a reason. We present, debate, and align before execution begins.",
    deliverables: ["Strategy Deck", "KPI Framework", "Creative Brief"],
  },
  {
    number: "03",
    title: "Execution",
    subtitle: "Weeks 5–12",
    description:
      "Design, build, write, launch. Agile sprints with weekly demos. You see progress constantly and have direct input throughout. Nothing ships without your approval.",
    deliverables: ["Design System", "Development", "Campaign Launch"],
  },
  {
    number: "04",
    title: "Results",
    subtitle: "Month 3+",
    description:
      "We track, analyze, and optimize. Monthly reports with real numbers against real benchmarks. We don't declare success until your goals are met — and then we raise the bar.",
    deliverables: ["Monthly Reports", "Optimization", "Growth Planning"],
  },
];

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-y relative overflow-hidden bg-surface/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-2xl mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              How We Work
            </span>
          </div>
          <h2 className="text-display text-balance mb-4">
            From first call to{" "}
            <span className="text-gradient-gold">measurable results</span>
          </h2>
          <p className="text-subheading">
            A proven process, refined across 120+ projects. No surprises, no disappearing acts — just steady, transparent progress toward your goals.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-[3.25rem] left-[calc(12.5%-20px)] right-[calc(12.5%-20px)] h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.7, ease: EASE }}
                className="group relative"
              >
                {/* Step number dot */}
                <div className="relative flex items-center mb-6">
                  <div className="w-[3.5rem] h-[3.5rem] rounded-full bg-[#0A0A0A] border border-gold/20 group-hover:border-gold/50 group-hover:bg-gold/5 transition-all duration-300 flex items-center justify-center flex-shrink-0 z-10">
                    <span className="font-display font-black text-sm text-gold">{step.number}</span>
                  </div>
                </div>

                {/* Subtitle */}
                <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold/60 mb-2">
                  {step.subtitle}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl mb-3 group-hover:text-gold transition-colors duration-200">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {step.description}
                </p>

                {/* Deliverables */}
                <div className="space-y-1.5">
                  {step.deliverables.map((d) => (
                    <div key={d} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-gold/50 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{d}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

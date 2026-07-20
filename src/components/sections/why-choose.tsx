"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const pillars = [
  {
    number: "01",
    title: "Strategy-First Thinking",
    description:
      "Every project begins with a deep understanding of your market, competitors, and customers. We build strategies that are specific to your situation — never templated.",
  },
  {
    number: "02",
    title: "Obsessive Execution",
    description:
      "Pixel-perfect design. Type-safe code. Data-driven campaigns. We obsess over the details that most agencies treat as afterthoughts.",
  },
  {
    number: "03",
    title: "Measurable Results",
    description:
      "We set clear KPIs before we begin and track them rigorously throughout. If it can't be measured, we don't promise it.",
  },
  {
    number: "04",
    title: "Transparent Partnership",
    description:
      "Weekly reports. Real-time dashboards. Direct access to your team. You'll always know exactly what we're doing and why.",
  },
];

const differentiators = [
  { value: "120+", label: "Projects Shipped" },
  { value: "98%", label: "Client Retention" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "24h", label: "Response Time" },
];

export function WhyChooseSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-y relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="h-px w-8 bg-gold/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Why Target Agency
              </span>
            </div>
            <h2 className="text-display text-balance">
              The agency for businesses that{" "}
              <span className="text-gradient-gold">refuse to blend in</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
            className="flex flex-col justify-end"
          >
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              We don't do average. We never have. Since day one, our only standard has been world-class — and that standard applies equally to a three-person startup and a publicly listed corporation.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              The agencies you've worked with before probably promised a lot and delivered a template. We deliver what we promise, and we only promise what we can deliver.
            </p>
          </motion.div>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.09, duration: 0.65, ease: EASE }}
              className={cn(
                "group relative p-6 rounded-2xl border border-white/6",
                "hover:border-gold/20 hover:bg-surface transition-all duration-300",
                "overflow-hidden"
              )}
            >
              {/* Large decorative number */}
              <span className="absolute -top-3 -right-2 font-display font-black text-7xl text-white/3 group-hover:text-gold/6 transition-colors duration-500 select-none pointer-events-none leading-none">
                {pillar.number}
              </span>

              <div className="relative z-10">
                <div className="w-8 h-0.5 bg-gold/40 mb-5 group-hover:w-12 group-hover:bg-gold/70 transition-all duration-300" />
                <h3 className="font-display font-semibold text-base mb-3 group-hover:text-gold transition-colors duration-200">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/6 rounded-2xl overflow-hidden border border-white/6"
        >
          {differentiators.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0A0A0A] hover:bg-surface transition-colors duration-300 px-6 py-7 text-center group"
            >
              <div className="font-display font-bold text-3xl lg:text-4xl text-gold group-hover:scale-110 transition-transform duration-300 inline-block">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

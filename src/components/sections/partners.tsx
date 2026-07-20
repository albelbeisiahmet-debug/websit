"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const partners = [
  "Lumina Fashion",
  "TechVault",
  "AlShamal Properties",
  "Zest Kitchen",
  "MindEdge",
  "PayFlow",
  "Noor Wellness",
  "Volta Energy",
  "Meridian Hotels",
  "Axiom Legal",
  "Sunrise Clinics",
  "Urban Construct",
];

export function PartnersSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 relative overflow-hidden bg-surface/20">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by 85+ brands across the Middle East & Turkey
          </p>
        </motion.div>

        {/* Partner logos — text-based with subtle hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
          className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4"
        >
          {partners.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 * i, duration: 0.4, ease: EASE }}
              className="group px-5 py-2.5 rounded-lg border border-transparent hover:border-white/8 hover:bg-white/3 transition-all duration-200 cursor-default"
            >
              <span className="font-display font-semibold text-sm text-muted-foreground/60 group-hover:text-muted-foreground transition-colors duration-200 whitespace-nowrap">
                {name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

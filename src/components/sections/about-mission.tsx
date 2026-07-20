"use client";

import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";

const values = [
  {
    icon: "◆",
    title: "Excellence",
    description:
      "We obsess over every detail — from pixel-perfect design to flawless code. Good enough is never enough.",
  },
  {
    icon: "◈",
    title: "Innovation",
    description:
      "We stay ahead of the curve, embracing AI, emerging technologies, and bold creative thinking.",
  },
  {
    icon: "◉",
    title: "Partnership",
    description:
      "Your success is our success. We work as an extension of your team, not just a vendor.",
  },
  {
    icon: "◐",
    title: "Transparency",
    description:
      "No black boxes. We communicate clearly, report honestly, and share both wins and lessons.",
  },
];

export function AboutMission() {
  const t = useTranslations("about");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-y" aria-label="Mission and values">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Story block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-gold/40" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Our Story
              </span>
            </div>
            <p className="text-foreground/90 text-lg leading-relaxed">
              {t("story")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-2xl bg-surface border border-white/6 hover:border-gold/15 transition-colors duration-300"
            >
              <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                <span className="text-gold text-sm font-bold">M</span>
              </div>
              <h3 className="font-display font-semibold text-base mb-2 text-gold">
                {t("mission")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("missionText")}
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-2xl bg-surface border border-white/6 hover:border-gold/15 transition-colors duration-300"
            >
              <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                <span className="text-gold text-sm font-bold">V</span>
              </div>
              <h3 className="font-display font-semibold text-base mb-2 text-gold">
                {t("vision")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("visionText")}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Values */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="mb-10"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("values")}
            </span>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.3 + i * 0.09,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group p-6 rounded-2xl bg-surface border border-white/6 hover:border-gold/15 hover:bg-surface-elevated transition-all duration-300"
              >
                <span className="block text-2xl mb-4 text-gold/60 group-hover:text-gold transition-colors duration-300">
                  {v.icon}
                </span>
                <h4 className="font-display font-semibold text-base mb-2 group-hover:text-gold transition-colors duration-200">
                  {v.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { Locale } from "@/lib/constants";

interface AboutHeroProps {
  locale: Locale;
}

export function AboutHero({ locale: _locale }: AboutHeroProps) {
  const t = useTranslations("about");

  return (
    <section className="relative pt-32 pb-20 overflow-hidden" aria-label="About hero">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div className="absolute -top-[5%] left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="h-px w-8 bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Our Story
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-hero mb-6 text-balance"
          >
            {t("heading")}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-subheading max-w-2xl text-balance"
          >
            {t("subheading")}
          </motion.p>
        </div>

        {/* Large decorative letter */}
        <div
          className="absolute top-12 right-8 font-display font-black text-[220px] leading-none select-none pointer-events-none opacity-[0.025] text-gold"
          aria-hidden
        >
          T
        </div>
      </div>
    </section>
  );
}

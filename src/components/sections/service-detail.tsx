"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

interface ServiceData {
  titleEn: string;
  descriptionEn: string;
  heroTagline: string;
  gradient: string;
  features: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
}

interface ServiceDetailProps {
  service: ServiceData;
  locale: Locale;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  const featuresRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-10%" });
  const processInView = useInView(processRef, { once: true, margin: "-10%" });

  return (
    <>
      {/* Hero */}
      <section
        className={cn("relative pt-32 pb-24 overflow-hidden bg-gradient-to-br", service.gradient)}
        aria-label={`${service.titleEn} hero`}
      >
        <div className="absolute inset-0 bg-[#0A0A0A]/60" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="h-px w-8 bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Service
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-hero mb-4 text-balance max-w-3xl"
          >
            {service.titleEn}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-gold font-light italic mb-4"
          >
            {service.heroTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-subheading max-w-2xl"
          >
            {service.descriptionEn}
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="section-y" aria-label="Features">
        <div ref={featuresRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-10"
          >
            <span className="h-px w-8 bg-gold/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              What's Included
            </span>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.07,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group p-5 rounded-2xl bg-surface border border-white/6 hover:border-gold/15 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="text-gold mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-semibold text-sm mb-1 group-hover:text-gold transition-colors duration-200">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-y bg-surface/30" aria-label="Our process">
        <div ref={processRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-gold/40" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                How We Work
              </span>
            </div>
            <h2 className="text-display max-w-xl">Our Process</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative p-6 rounded-2xl border border-white/6 hover:border-gold/15 transition-all duration-300 group"
              >
                {/* Connecting line (not on last item) */}
                {i < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-5 h-px bg-gold/15 z-10" />
                )}

                <span className="font-display font-black text-5xl text-gold/10 group-hover:text-gold/15 transition-colors duration-300 mb-4 block">
                  {step.step}
                </span>
                <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-gold transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

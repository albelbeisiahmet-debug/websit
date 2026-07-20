"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

import { caseStudies } from "@/data/case-studies";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export { caseStudies };

export function CaseStudiesList({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.slug}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.65, ease: EASE }}
            >
              <Link
                href={`/${locale}/case-studies/${cs.slug}`}
                className="group block rounded-2xl border border-white/6 overflow-hidden hover:border-white/12 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  {/* Color band */}
                  <div className={cn(
                    "lg:col-span-1 relative min-h-[160px] lg:min-h-0 bg-gradient-to-br",
                    cs.gradient
                  )}>
                    <div className="absolute inset-0 bg-black/30" />
                    <div
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage: "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                    {/* Industry pill */}
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 backdrop-blur-sm">
                        {cs.industry}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-4 p-7 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      <div className="flex-1">
                        <div className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/70 mb-2">
                          {cs.client} · {cs.year}
                        </div>
                        <h3 className="font-display font-bold text-xl lg:text-2xl mb-3 group-hover:text-gold transition-colors duration-200 text-balance">
                          {cs.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-2xl">
                          {cs.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {cs.services.map((svc) => (
                            <span
                              key={svc}
                              className="px-2.5 py-1 rounded-full text-[10px] text-muted-foreground bg-white/4 border border-white/6"
                            >
                              {svc}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="flex lg:flex-col gap-4 lg:gap-3 flex-shrink-0 lg:min-w-[160px]">
                        {cs.metrics.map((m) => (
                          <div key={m.label} className="text-center lg:text-right">
                            <div className="font-display font-bold text-2xl text-gold">{m.value}</div>
                            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Arrow */}
                      <div className="hidden lg:flex flex-col justify-start pt-1 flex-shrink-0">
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold/40 group-hover:bg-gold/10 transition-all duration-300">
                          <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-gold transition-colors duration-200" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

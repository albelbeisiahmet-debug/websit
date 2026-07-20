"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

interface CTASectionProps {
  locale: Locale;
}

export function CTASection({ locale }: CTASectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12%" });

  return (
    <section
      ref={ref}
      className="section-y overflow-hidden"
      aria-label="Call to action"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-surface border border-gold/12" />

          {/* Gold radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.10),transparent_60%)]" aria-hidden />

          {/* Top edge gold line */}
          <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden />

          {/* Floating decorative shapes */}
          <motion.div
            className="absolute -top-10 -right-10 w-60 h-60 border border-gold/8 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            aria-hidden
          />
          <motion.div
            className="absolute -bottom-14 -left-14 w-80 h-80 border border-gold/5 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            aria-hidden
          />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
            aria-hidden
          />

          {/* Content */}
          <div className="relative z-10 text-center py-16 px-6 lg:py-20 lg:px-12">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-gold border border-gold/20 mb-8"
            >
              <CalendarDays size={13} className="text-gold" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-gold">
                Free Consultation
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-display max-w-3xl mx-auto mb-5 text-balance"
            >
              Ready to{" "}
              <span className="text-gradient-gold">Elevate Your Brand</span>
              {" "}to the Next Level?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.28, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-subheading max-w-xl mx-auto mb-10 text-balance"
            >
              Book a free 30-minute strategy call with our team. No obligations, just actionable insights for your brand.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.38, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              {/* Primary */}
              <Link
                href={`/${locale}/book-meeting`}
                className={cn(
                  "group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full",
                  "bg-gold text-black font-semibold text-sm",
                  "hover:shadow-[0_0_36px_rgba(212,175,55,0.50)] hover:scale-[1.03]",
                  "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                )}
              >
                <CalendarDays size={15} />
                Book Your Free Call
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              {/* Secondary */}
              <Link
                href={`/${locale}/contact`}
                className={cn(
                  "inline-flex items-center gap-2 px-7 py-3.5 rounded-full",
                  "border border-white/12 text-foreground font-medium text-sm",
                  "hover:border-gold/30 hover:bg-gold/5 hover:text-gold",
                  "transition-all duration-300"
                )}
              >
                Send a Message
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-10 text-xs text-muted-foreground"
            >
              {["No credit card required", "24h response time", "100% free consultation"].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-gold/60" />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

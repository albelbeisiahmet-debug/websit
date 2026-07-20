"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

// ── Animated word-by-word text reveal ─────────
function WordReveal({
  text,
  className,
  delay = 0,
  accent = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  accent?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 32, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: delay + i * 0.1,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={cn(
            "inline-block",
            i < words.length - 1 ? "mr-[0.28em]" : ""
          )}
        >
          {accent ? (
            <span className="text-gradient-gold">{word}</span>
          ) : (
            word
          )}
        </motion.span>
      ))}
    </span>
  );
}

// ── Background particle grid ───────────────────
function HeroBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Gold radial glow — top center */}
      <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gold/6 blur-[120px]" />

      {/* Subtle secondary glow — right */}
      <div className="absolute top-1/3 -right-[15%] w-[500px] h-[500px] rounded-full bg-gold/4 blur-[100px]" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Diagonal scan line — subtle */}
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          background:
            "repeating-linear-gradient(135deg, transparent, transparent 80px, rgba(212,175,55,0.3) 80px, rgba(212,175,55,0.3) 81px)",
        }}
        animate={{ backgroundPosition: ["0 0", "80px 80px"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0A0A0A_100%)]" />

      {/* Floating abstract elements */}
      <motion.div
        className="absolute top-[18%] left-[8%] w-[120px] h-[120px] border border-gold/10 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-[22%] left-[8%] w-[80px] h-[80px] border border-gold/6 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[22%] right-[8%] w-[160px] h-[160px] border border-gold/8 rotate-45"
        animate={{ rotate: [45, 90, 45] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// ── Stats strip ────────────────────────────────
const stats = [
  { value: "120+", label: "Projects" },
  { value: "85+",  label: "Clients" },
  { value: "5+",   label: "Years" },
  { value: "98%",  label: "Retention" },
];

// ── Main Hero ──────────────────────────────────
interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const t = useTranslations("hero");
  return (
    <section
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <HeroBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center pt-20 pb-10">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-gold border border-gold/20 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">
              {t("badge")}
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-hero text-balance mb-6 max-w-5xl">
            <WordReveal text={t("heading")} delay={0.15} />
            {" "}
            <WordReveal text={t("headingAccent")} delay={0.45} accent />
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-subheading max-w-2xl mb-10 text-balance"
          >
            {t("subheading")}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-16"
          >
            {/* Primary CTA */}
            <Link
              href={`/${locale}/contact`}
              className={cn(
                "group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full",
                "bg-gold text-black font-semibold text-sm",
                "hover:shadow-[0_0_32px_rgba(212,175,55,0.45)] hover:scale-[1.03]",
                "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              )}
            >
              <span>{t("cta")}</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              href={`/${locale}/portfolio`}
              className={cn(
                "group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full",
                "border border-white/12 text-foreground font-medium text-sm",
                "hover:border-gold/30 hover:bg-gold/5 hover:text-gold",
                "transition-all duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/30"
              )}
            >
              <span>{t("ctaSecondary")}</span>
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-x-10 gap-y-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.2 + i * 0.1,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center gap-0.5"
              >
                <span className="text-2xl font-display font-bold text-gradient-gold">
                  {s.value}
                </span>
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground/50">
          {t("scrollHint")}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-gold/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

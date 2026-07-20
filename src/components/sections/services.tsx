"use client";

import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

// ── Service icons (inline SVG) ─────────────────
const WebDevIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <path d="M8 21h8M12 17v4"/>
    <path d="m6 8 4 4-4 4"/>
    <path d="M14 15h4"/>
  </svg>
);

const BrandingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
    <path d="M2 17l10 5 10-5"/>
    <path d="M2 12l10 5 10-5"/>
  </svg>
);

const MarketingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

const SocialIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="18" cy="5" r="3"/>
    <circle cx="6" cy="12" r="3"/>
    <circle cx="18" cy="19" r="3"/>
    <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/>
  </svg>
);

const AIIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 2a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z"/>
    <path d="M12 14a8 8 0 0 0-8 8h16a8 8 0 0 0-8-8z"/>
    <path d="M17 9h2a2 2 0 0 1 0 4h-2"/>
    <path d="M7 9H5a2 2 0 0 0 0 4h2"/>
  </svg>
);

const SEOIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.35-4.35"/>
    <path d="M11 8v6"/>
    <path d="M8 11h6"/>
  </svg>
);

const serviceItems = [
  { key: "webDev",         href: "/services/web-development",   Icon: WebDevIcon,    delay: 0 },
  { key: "branding",       href: "/services/branding",          Icon: BrandingIcon,  delay: 0.08 },
  { key: "digitalMarketing", href: "/services/digital-marketing", Icon: MarketingIcon, delay: 0.16 },
  { key: "socialMedia",    href: "/services/social-media",      Icon: SocialIcon,    delay: 0.24 },
  { key: "aiSolutions",    href: "/ai-solutions",               Icon: AIIcon,        delay: 0.32 },
  { key: "seo",            href: "/services/seo",               Icon: SEOIcon,       delay: 0.40 },
];

interface ServiceCardProps {
  item: typeof serviceItems[number];
  locale: Locale;
  inView: boolean;
}

function ServiceCard({ item, locale, inView }: ServiceCardProps) {
  const t = useTranslations("services");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: item.delay,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        href={`/${locale}${item.href}`}
        className={cn(
          "group relative flex flex-col h-full p-6 lg:p-7 rounded-2xl",
          "bg-surface border border-white/6",
          "hover:border-gold/20 hover:bg-surface-elevated",
          "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
        )}
      >
        {/* Hover glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top_left,rgba(212,175,55,0.04),transparent_60%)]" />

        {/* Icon */}
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center mb-5",
          "bg-gold/8 text-gold border border-gold/12",
          "group-hover:bg-gold/12 group-hover:border-gold/20 group-hover:shadow-[0_0_16px_rgba(212,175,55,0.15)]",
          "transition-all duration-300"
        )}>
          <item.Icon />
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-lg text-foreground mb-2.5 group-hover:text-gold transition-colors duration-200">
          {t(`${item.key}.title` as any)}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
          {t(`${item.key}.description` as any)}
        </p>

        {/* Link hint */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-gold/60 group-hover:text-gold transition-colors duration-200">
          <span>{t("learnMore")}</span>
          <ArrowRight
            size={12}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </Link>
    </motion.div>
  );
}

interface ServicesSectionProps {
  locale: Locale;
}

export function ServicesSection({ locale }: ServicesSectionProps) {
  const t = useTranslations("services");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-y" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="h-px w-8 bg-gold/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {t("heading")}
            </span>
          </motion.div>

          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-display mb-4"
          >
            {t("subheading")}
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mb-10">
          {serviceItems.map((item) => (
            <ServiceCard key={item.key} item={item} locale={locale} inView={inView} />
          ))}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center"
        >
          <Link
            href={`/${locale}/services`}
            className={cn(
              "inline-flex items-center gap-2 px-6 py-3 rounded-full",
              "border border-white/10 text-sm font-medium text-muted-foreground",
              "hover:border-gold/25 hover:text-foreground hover:bg-gold/4",
              "transition-all duration-300"
            )}
          >
            {t("viewAll")}
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

// ── Static placeholder projects (replaced by DB data later) ───
const placeholderProjects = [
  {
    id: "1",
    title: "Lumina Fashion",
    category: "Branding & Web",
    description: "Complete brand identity and e-commerce platform for a luxury fashion startup.",
    tags: ["Branding", "Next.js", "E-Commerce"],
    accentColor: "#D4AF37",
    gradient: "from-amber-950/40 to-zinc-900/60",
  },
  {
    id: "2",
    title: "TechVault SaaS",
    category: "Web Development",
    description: "B2B SaaS dashboard with real-time analytics and AI-powered insights.",
    tags: ["React", "TypeScript", "AI"],
    accentColor: "#A78BFA",
    gradient: "from-violet-950/40 to-zinc-900/60",
  },
  {
    id: "3",
    title: "Noor Wellness",
    category: "Digital Marketing",
    description: "360° digital marketing campaign that tripled organic traffic in 6 months.",
    tags: ["SEO", "Content", "Social"],
    accentColor: "#34D399",
    gradient: "from-emerald-950/40 to-zinc-900/60",
  },
];

interface ProjectCardProps {
  project: typeof placeholderProjects[number];
  index: number;
  locale: Locale;
  inView: boolean;
}

function ProjectCard({ project, index, locale, inView }: ProjectCardProps) {
  const t = useTranslations("portfolio");

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.12,
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative rounded-2xl overflow-hidden border border-white/6 hover:border-white/12 transition-all duration-500"
    >
      {/* Placeholder image area */}
      <div
        className={cn(
          "relative h-56 lg:h-64 bg-gradient-to-br",
          project.gradient
        )}
      >
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Large initial letter */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden
        >
          <span
            className="font-display font-black text-[120px] leading-none select-none"
            style={{ color: project.accentColor, opacity: 0.08 }}
          >
            {project.title[0]}
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full border text-xs font-medium tracking-wide"
          style={{
            borderColor: `${project.accentColor}30`,
            color: project.accentColor,
            background: `${project.accentColor}10`,
          }}
        >
          {project.category}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center gap-3">
          <Link
            href={`/${locale}/portfolio/${project.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium hover:bg-white/20 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {t("viewCase")} <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
        <h3 className="font-display font-semibold text-lg mb-1.5 group-hover:text-gold transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/4 text-muted-foreground border border-white/6"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

interface PortfolioPreviewProps {
  locale: Locale;
}

export function PortfolioPreview({ locale }: PortfolioPreviewProps) {
  const t = useTranslations("portfolio");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-y" aria-labelledby="portfolio-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div className="max-w-xl">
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
              id="portfolio-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-display"
            >
              {t("subheading")}
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link
              href={`/${locale}/portfolio`}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors duration-200 group"
            >
              {t("allProjects")}
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {placeholderProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              locale={locale}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

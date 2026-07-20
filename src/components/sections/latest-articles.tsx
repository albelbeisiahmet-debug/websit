"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const articles = [
  {
    slug: "digital-marketing-trends-2026",
    category: "Strategy",
    title: "10 Digital Marketing Trends Reshaping Business in 2026",
    excerpt:
      "AI-generated content, hyper-personalized ad targeting, and the death of the third-party cookie are changing everything. Here's what your strategy needs to adapt.",
    author: "Ahmet Yılmaz",
    readTime: 8,
    date: "Jan 12, 2026",
    gradient: "from-amber-500/8 to-violet-500/8",
  },
  {
    slug: "why-your-website-kills-conversions",
    category: "Web Development",
    title: "Why Your Website Is Killing Your Conversions (And How to Fix It)",
    excerpt:
      "A beautiful website that doesn't convert is an expensive hobby. We analyzed 50 underperforming sites and found the same 6 problems. Here's the full audit.",
    author: "Zeynep Kara",
    readTime: 6,
    date: "Jan 8, 2026",
    gradient: "from-blue-500/8 to-cyan-500/8",
  },
  {
    slug: "ai-powered-marketing-guide-2026",
    category: "AI & Technology",
    title: "The Complete Guide to AI-Powered Marketing in 2026",
    excerpt:
      "From automated campaign optimization to AI-generated video ads — this is the toolkit every marketing team needs. We break down what actually works vs. the hype.",
    author: "Mert Çelik",
    readTime: 12,
    date: "Dec 28, 2025",
    gradient: "from-emerald-500/8 to-teal-500/8",
  },
];

export function LatestArticlesSection({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section ref={ref} className="section-y relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-gold/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Insights
              </span>
            </div>
            <h2 className="text-display text-balance">
              Latest from our{" "}
              <span className="text-gradient-gold">thought leaders</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors duration-200"
            >
              View all articles <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {articles.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.65, ease: EASE }}
            >
              <Link
                href={`/${locale}/blog/${article.slug}`}
                className={cn(
                  "group block h-full rounded-2xl border border-white/6 overflow-hidden",
                  "hover:border-white/12 transition-all duration-300"
                )}
              >
                {/* Category banner */}
                <div className={cn(
                  "h-40 relative overflow-hidden bg-gradient-to-br",
                  article.gradient
                )}>
                  <div className="absolute inset-0 bg-[#0A0A0A]/40" />
                  {/* Pattern overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                      backgroundImage: "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                  <h3 className="font-display font-semibold text-base leading-snug mb-3 group-hover:text-gold transition-colors duration-200 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground/60 pt-3 border-t border-white/5">
                    <div className="flex items-center gap-1.5">
                      <User size={11} />
                      <span>{article.author}</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <div className="flex items-center gap-1.5">
                      <Clock size={11} />
                      <span>{article.readTime} min read</span>
                    </div>
                    <span className="ml-auto">{article.date}</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

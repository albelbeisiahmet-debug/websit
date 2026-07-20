"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

import { portfolioProjects } from "@/data/portfolio";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export { portfolioProjects };

const categories = ["All", "E-Commerce", "Technology", "Healthcare", "Real Estate", "Food & Beverage", "Education", "Financial Services"];

export function PortfolioGrid({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === activeCategory);

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                activeCategory === cat
                  ? "bg-gold text-black"
                  : "bg-surface border border-white/8 text-muted-foreground hover:text-foreground hover:border-white/15"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: EASE }}
                className={cn(project.featured && i === 0 ? "md:col-span-2" : "")}
              >
                <Link
                  href={`/${locale}/portfolio/${project.slug}`}
                  className="group block h-full rounded-2xl border border-white/6 overflow-hidden hover:border-white/12 transition-all duration-300"
                >
                  {/* Image area */}
                  <div className={cn(
                    "relative overflow-hidden bg-gradient-to-br",
                    project.gradient,
                    project.featured && i === 0 ? "h-64" : "h-48"
                  )}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage: "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />

                    {/* Result badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-gold text-black">
                        {project.result}
                      </span>
                    </div>

                    {/* Year */}
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-sm">
                        {project.year}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <ArrowUpRight size={20} className="text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-display font-bold text-lg group-hover:text-gold transition-colors duration-200">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-gold/8 text-gold border border-gold/12">
                        {project.category}
                      </span>
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-[10px] text-muted-foreground bg-white/4 border border-white/6"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">No projects found in this category.</p>
        )}
      </div>
    </section>
  );
}

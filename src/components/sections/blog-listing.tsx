"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Search, Clock, User, ArrowRight, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

import { blogPosts } from "@/data/blog";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export { blogPosts };

const allCategories = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];

export function BlogListing({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      search === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Search + filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-surface border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold/30 transition-colors duration-200"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "bg-gold text-black"
                    : "bg-surface border border-white/8 text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-16">No articles found.</p>
        )}

        {/* Featured posts */}
        {featured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {featured.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.65, ease: EASE }}
              >
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="group block h-full rounded-2xl border border-white/6 overflow-hidden hover:border-white/12 transition-all duration-300"
                >
                  <div className={cn(
                    "h-52 relative overflow-hidden bg-gradient-to-br",
                    post.gradient
                  )}>
                    <div className="absolute inset-0 bg-[#0A0A0A]/30" />
                    <div
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage: "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/12 text-white border border-white/15 backdrop-blur-sm">
                        {post.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold/20 text-gold border border-gold/20 backdrop-blur-sm">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-5 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                    <h3 className="font-display font-bold text-lg mb-2 group-hover:text-gold transition-colors duration-200 text-balance line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground/60">
                      <div className="flex items-center gap-1.5"><User size={10} />{post.author}</div>
                      <div className="w-1 h-1 rounded-full bg-white/20" />
                      <div className="flex items-center gap-1.5"><Clock size={10} />{post.readTime} min</div>
                      <span className="ml-auto">{post.date}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        {/* Rest of posts */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.07, duration: 0.55, ease: EASE }}
              >
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="group block h-full rounded-2xl border border-white/6 overflow-hidden hover:border-white/12 transition-all duration-300"
                >
                  <div className={cn("h-36 relative overflow-hidden bg-gradient-to-br", post.gradient)}>
                    <div className="absolute inset-0 bg-[#0A0A0A]/30" />
                    <div className="absolute bottom-3 left-3">
                      <span className="px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                    <h3 className="font-display font-bold text-base mb-2 group-hover:text-gold transition-colors duration-200 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground/50">
                      <div className="flex items-center gap-1"><Clock size={9} />{post.readTime} min</div>
                      <span className="ml-auto">{post.date}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Clock, User, Calendar, Share2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";
import { blogPosts } from "@/data/blog";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];
type BlogPost = (typeof blogPosts)[number];

const postContent: Record<string, React.ReactNode> = {
  "digital-marketing-trends-2026": (
    <div className="prose-content">
      <h2>The landscape has fundamentally shifted</h2>
      <p>
        If you're running the same digital marketing playbook you were using in 2024, you're already behind. The combination of AI-generated content flooding every channel, the collapse of third-party cookies, and a new generation of ad targeting capabilities has created a divergence: brands that adapt are seeing extraordinary results, while those that don't are watching their metrics slowly decay.
      </p>
      <h2>1. AI content is everywhere — standing out requires human intelligence</h2>
      <p>
        The race to publish AI-generated content has made the internet more full and less useful. Counterintuitively, this creates a massive opportunity for brands that invest in authentic, expert-driven content. Google's E-E-A-T (Experience, Expertise, Authoritativeness, Trust) signals are being weighted more heavily precisely because AI-generated fluff has become so prevalent.
      </p>
      <p>
        Our recommendation: use AI for research, outlines, and first drafts. Finish with human expertise. The ratio that's working for our clients right now is 30% AI-assisted, 70% human refinement.
      </p>
      <h2>2. First-party data isn't optional anymore</h2>
      <p>
        The third-party cookie is dead. If you haven't built a first-party data strategy — email lists, customer databases, owned community — you're now dependent on paying platforms for access to your own audience. The cost of this dependency has grown by an average of 47% year-over-year since 2023.
      </p>
      <h2>3. Short-form video is the primary discovery channel for under-45 audiences</h2>
      <p>
        TikTok, Instagram Reels, and YouTube Shorts now account for more initial brand discovery than Google Search for audiences under 45. If your content strategy doesn't include native short-form video, you're invisible to a growing percentage of potential customers.
      </p>
      <h2>4. Hyper-personalization at scale is now accessible</h2>
      <p>
        AI tools have made it possible to serve genuinely personalized content and ad experiences at a scale that previously required enterprise budgets. Dynamic creative optimization, personalized landing page content, and AI-generated email personalization are no longer for Fortune 500 companies only.
      </p>
      <h2>5. Social commerce is becoming primary commerce for mobile users</h2>
      <p>
        Instagram Shopping, TikTok Shop, and Pinterest's buyable pins are turning social platforms into full commerce experiences. Brands that have integrated their product catalog with social commerce are seeing 30–50% higher conversion rates compared to traffic redirected to external sites.
      </p>
    </div>
  ),
};

const defaultContent = (post: BlogPost) => (
  <div className="prose-content">
    <h2>Introduction</h2>
    <p>
      {post.excerpt} In this article, we'll explore the key concepts, share data from our client work, and give you actionable steps you can implement immediately.
    </p>
    <h2>The core challenge</h2>
    <p>
      Most businesses approach this problem with the wrong frame. They focus on tactics when they should be focusing on strategy. The best tactic executed without strategic clarity is just expensive noise.
    </p>
    <p>
      The brands that are winning in 2026 share one characteristic: they've figured out what they're uniquely positioned to offer, and they've built every digital touchpoint around communicating that positioning consistently.
    </p>
    <h2>What the data tells us</h2>
    <p>
      Across our 85+ active client relationships, we see a consistent pattern: the top quartile performers invest disproportionately in brand clarity. Not advertising spend — brand clarity. They know their audience, their positioning, and their message. Everything else is execution.
    </p>
    <h2>A framework for action</h2>
    <p>
      We recommend approaching this through three lenses: What does your audience actually want? What can you credibly deliver? Where do competitors leave gaps? The intersection of those three questions is your positioning, and your positioning drives your strategy.
    </p>
    <h2>Getting started</h2>
    <p>
      The best time to act on this was two years ago. The second best time is now. Schedule a free strategy call with our team to discuss how these principles apply to your specific situation.
    </p>
  </div>
);

const relatedPosts = blogPosts.slice(0, 3);

interface BlogPostProps {
  post: BlogPost;
  locale: Locale;
}

export function BlogPost({ post, locale }: BlogPostProps) {
  const content = postContent[post.slug] ?? defaultContent(post);

  return (
    <>
      {/* Hero */}
      <section className={cn("relative pt-32 pb-0 overflow-hidden bg-gradient-to-br", post.gradient)}>
        <div className="absolute inset-0 bg-[#0A0A0A]/80" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pb-16">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mb-8"
          >
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <ArrowLeft size={14} />
              Back to Blog
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.5, ease: EASE }}
            className="mb-5"
          >
            <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-sm">
              {post.category}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
            className="text-display mb-6 text-balance"
          >
            {post.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: EASE }}
            className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gold/20 border border-gold/20 flex items-center justify-center">
                <User size={12} className="text-gold" />
              </div>
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={13} />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={13} />
              <span>{post.readTime} min read</span>
            </div>
          </motion.div>
        </div>

        <div className="h-12 bg-gradient-to-b from-transparent to-[#0A0A0A] relative z-10" />
      </section>

      {/* Content */}
      <section className="section-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

            {/* Article */}
            <article className="lg:col-span-3">
              <div className="text-base text-muted-foreground leading-relaxed mb-6 p-5 rounded-xl border border-white/8 bg-surface/50 italic">
                {post.excerpt}
              </div>

              <div className="article-body space-y-6">
                <style>{`
                  .article-body h2 {
                    font-family: var(--font-syne);
                    font-size: 1.4rem;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    color: #F8F8F8;
                    margin-top: 2.5rem;
                    margin-bottom: 0.75rem;
                    padding-left: 0.75rem;
                    border-left: 3px solid #D4AF37;
                  }
                  .article-body p {
                    font-size: 0.9375rem;
                    line-height: 1.75;
                    color: #A1A1AA;
                    margin-bottom: 0;
                  }
                  .article-body .prose-content > * + * {
                    margin-top: 1.25rem;
                  }
                `}</style>
                {content}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-white/8">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-xs bg-surface border border-white/8 text-muted-foreground hover:border-gold/25 hover:text-gold transition-colors duration-200 cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Share */}
              <div className="flex items-center gap-3 mt-6">
                <span className="text-sm text-muted-foreground">Share:</span>
                <button className="px-3 py-1.5 rounded-lg text-xs bg-surface border border-white/8 text-muted-foreground hover:border-gold/25 hover:text-gold transition-colors duration-200 flex items-center gap-1.5">
                  <Share2 size={11} /> Copy Link
                </button>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="sticky top-28 space-y-5">
                {/* About the author */}
                <div className="p-5 rounded-2xl bg-surface border border-white/8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/70 mb-4">
                    About the Author
                  </h3>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center font-display font-bold text-sm text-gold">
                      {post.author.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{post.author}</div>
                      <div className="text-xs text-muted-foreground">Target Agency</div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Digital strategy specialist with 8+ years of experience across the Middle East and Turkish markets.
                  </p>
                </div>

                {/* More articles */}
                <div className="p-5 rounded-2xl bg-surface border border-white/8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/70 mb-4">
                    More Articles
                  </h3>
                  <div className="space-y-3">
                    {relatedPosts.filter((p) => p.slug !== post.slug).slice(0, 3).map((related) => (
                      <Link
                        key={related.slug}
                        href={`/${locale}/blog/${related.slug}`}
                        className="group block"
                      >
                        <div className="text-xs text-gold/60 mb-0.5">{related.category}</div>
                        <div className="text-sm font-medium group-hover:text-gold transition-colors duration-150 line-clamp-2 text-balance">
                          {related.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={`/${locale}/book-meeting`}
                  className="group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gold text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] hover:scale-[1.02] transition-all duration-300"
                >
                  Book a Free Call
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

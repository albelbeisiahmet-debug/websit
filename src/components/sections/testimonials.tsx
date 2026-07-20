"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Emre Yıldız",
    role: "CEO",
    company: "TechVault",
    country: "🇹🇷",
    text: "Target Agency transformed our brand from scratch. Within 3 months of launch, our organic traffic tripled and our conversion rate doubled. The team's attention to detail is unmatched.",
    rating: 5,
    avatar: "EY",
  },
  {
    id: 2,
    name: "Sarah Al-Hassan",
    role: "Marketing Director",
    company: "Noor Wellness",
    country: "🇦🇪",
    text: "We hired Target Agency for social media management and the results were beyond expectations. Our Instagram following grew by 40K in just two months with genuine, engaged followers.",
    rating: 5,
    avatar: "SA",
  },
  {
    id: 3,
    name: "Mehmet Kaya",
    role: "Founder",
    company: "Lumina Fashion",
    country: "🇹🇷",
    text: "The branding and e-commerce website they built for us is stunning. Every detail reflects our brand's luxury positioning. We've received countless compliments from customers.",
    rating: 5,
    avatar: "MK",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < count ? "#D4AF37" : "none"}
          stroke="#D4AF37"
          strokeWidth="1.5"
          aria-hidden
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);

  const prev = useCallback(() => {
    setDir(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  const next = useCallback(() => {
    setDir(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit:  (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
  };

  return (
    <section
      ref={ref}
      className="section-y overflow-hidden"
      aria-label="Testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="h-px w-8 bg-gold/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Client Stories
            </span>
            <span className="h-px w-8 bg-gold/40" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-display"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Quote icon */}
          <div className="absolute -top-6 left-8 text-gold/15 pointer-events-none" aria-hidden>
            <Quote size={72} />
          </div>

          {/* Card */}
          <div className="relative rounded-2xl glass border border-white/6 p-8 lg:p-10 overflow-hidden">
            {/* Gold corner accent */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-3xl bg-gold/4 pointer-events-none" />

            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={current}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Stars */}
                <div className="mb-5">
                  <StarRating count={testimonials[current].rating} />
                </div>

                {/* Text */}
                <blockquote className="text-lg lg:text-xl text-foreground/90 leading-relaxed mb-8 font-light italic">
                  "{testimonials[current].text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-bold text-sm text-gold">
                      {testimonials[current].avatar}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonials[current].name}{" "}
                      <span aria-hidden>{testimonials[current].country}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {testimonials[current].role}, {testimonials[current].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                  className={cn(
                    "transition-all duration-300 rounded-full",
                    i === current
                      ? "w-6 h-1.5 bg-gold"
                      : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className={cn(
                  "w-9 h-9 rounded-full border border-white/10 flex items-center justify-center",
                  "text-muted-foreground hover:text-foreground hover:border-gold/25",
                  "transition-all duration-200"
                )}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className={cn(
                  "w-9 h-9 rounded-full border border-white/10 flex items-center justify-center",
                  "text-muted-foreground hover:text-foreground hover:border-gold/25",
                  "transition-all duration-200"
                )}
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

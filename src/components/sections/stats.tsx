"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function Counter({ target, suffix = "", prefix = "", duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

const statsData = [
  { value: 120, suffix: "+",  key: "projects",   icon: "📁" },
  { value: 85,  suffix: "+",  key: "clients",    icon: "🤝" },
  { value: 5,   suffix: "+",  key: "experience", icon: "⏳" },
  { value: 98,  suffix: "%",  key: "team",       icon: "✨" },
];

export function StatsSection() {
  const t = useTranslations("about.stats");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      ref={ref}
      className="relative py-20 overflow-hidden"
      aria-label="Statistics"
    >
      {/* Divider line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      {/* Background subtle glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,175,55,0.03),transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {statsData.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.12,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col items-center text-center gap-2 p-6"
            >
              {/* Value */}
              <div className="font-display font-bold text-5xl lg:text-6xl text-gradient-gold tabular-nums">
                {inView ? (
                  <Counter
                    target={stat.value}
                    suffix={stat.suffix}
                    duration={1800}
                  />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>

              {/* Label */}
              <p className="text-sm text-muted-foreground uppercase tracking-[0.12em] font-medium">
                {t(stat.key as any)}
              </p>

              {/* Decorative dot */}
              <div className="w-1 h-1 rounded-full bg-gold/40 mt-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

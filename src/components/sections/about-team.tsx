"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const team = [
  {
    name: "Ahmet Yılmaz",
    role: "Founder & CEO",
    bio: "10+ years in digital strategy and growth marketing across Turkey and MENA.",
    initials: "AY",
    gradient: "from-amber-900/40 to-zinc-800",
  },
  {
    name: "Zeynep Kara",
    role: "Creative Director",
    bio: "Award-winning designer passionate about brand storytelling and visual identity.",
    initials: "ZK",
    gradient: "from-violet-900/40 to-zinc-800",
  },
  {
    name: "Mert Çelik",
    role: "Lead Developer",
    bio: "Full-stack engineer specializing in high-performance Next.js and React applications.",
    initials: "MÇ",
    gradient: "from-emerald-900/40 to-zinc-800",
  },
  {
    name: "Fatima Al-Sayed",
    role: "Head of Marketing",
    bio: "Data-driven marketer with deep expertise in performance and content marketing.",
    initials: "FA",
    gradient: "from-rose-900/40 to-zinc-800",
  },
];

export function AboutTeam() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-y" aria-labelledby="team-heading">
      {/* Background accent */}
      <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="h-px w-8 bg-gold/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              The Team
            </span>
          </motion.div>

          <motion.h2
            id="team-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-display"
          >
            The People Behind the Work
          </motion.h2>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.1,
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative rounded-2xl overflow-hidden border border-white/6 hover:border-gold/15 transition-all duration-300"
            >
              {/* Avatar area */}
              <div className={cn("relative h-48 bg-gradient-to-br", member.gradient)}>
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center">
                    <span className="font-display font-bold text-2xl text-gold">
                      {member.initials}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 bg-surface group-hover:bg-surface-elevated transition-colors duration-300">
                <h3 className="font-display font-semibold text-base mb-0.5 group-hover:text-gold transition-colors duration-200">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-gold/70 mb-3 uppercase tracking-wide">
                  {member.role}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

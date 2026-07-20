"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle2, ArrowRight
} from "lucide-react";

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/constants";
import { SITE_EMAIL, SITE_PHONE, SOCIAL_LINKS } from "@/lib/constants";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const TikTokIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.81a8.18 8.18 0 004.78 1.54V6.9a4.85 4.85 0 01-1.01-.21z"/>
  </svg>
);

const contactInfo = [
  { icon: Mail, label: "Email", value: SITE_EMAIL, href: `mailto:${SITE_EMAIL}` },
  { icon: Phone, label: "Phone / WhatsApp", value: SITE_PHONE, href: `tel:${SITE_PHONE.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: "Istanbul, Turkey · Dubai, UAE", href: null },
  { icon: Clock, label: "Office Hours", value: "Mon–Fri, 09:00–18:00 (GMT+3)", href: null },
];

const subjects = [
  "New Project",
  "Digital Marketing",
  "Web Development",
  "Branding",
  "SEO",
  "AI Solutions",
  "Pricing Inquiry",
  "Partnership",
  "Other",
];

type FormState = "idle" | "sending" | "success" | "error";

export function ContactPageSection({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section ref={ref} className="section-y relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-px w-8 bg-gold/50" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Get in Touch</span>
              </div>
              <h2 className="text-display mb-4 text-balance">
                Let's build something{" "}
                <span className="text-gradient-gold">remarkable</span>
              </h2>
              <p className="text-subheading">
                Whether you have a specific project in mind or just want to explore possibilities, our team is ready to listen and advise.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/14 transition-colors duration-200">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm font-medium hover:text-gold transition-colors duration-150">
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Follow Us</div>
              <div className="flex gap-3">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/8 text-sm text-muted-foreground hover:text-foreground hover:border-white/15 transition-all duration-200"
                >
                  <InstagramIcon /> Instagram
                </a>
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/8 text-sm text-muted-foreground hover:text-foreground hover:border-white/15 transition-all duration-200"
                >
                  <TikTokIcon /> TikTok
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-white/8 h-48 bg-surface relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-2">
                <MapPin size={24} className="text-gold/40" />
                <p className="text-xs text-muted-foreground">Istanbul, Turkey</p>
                <p className="text-xs text-muted-foreground/60">Map integration available</p>
              </div>
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
            </div>

            {/* Book a meeting */}
            <Link
              href={`/${locale}/book-meeting`}
              className="group flex items-center justify-between px-5 py-4 rounded-xl border border-gold/20 bg-gold/5 hover:bg-gold/10 hover:border-gold/35 transition-all duration-300"
            >
              <div>
                <div className="font-semibold text-sm mb-0.5">Prefer a call?</div>
                <div className="text-xs text-muted-foreground">Book a free 30-min strategy session</div>
              </div>
              <ArrowRight size={16} className="text-gold transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: EASE }}
            className="lg:col-span-3"
          >
            <div className="p-7 rounded-2xl border border-white/8 bg-surface">
              {formState === "success" ? (
                <div className="flex flex-col items-center text-center py-12 gap-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 size={28} className="text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground text-sm">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => { setFormState("idle"); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                    className="text-sm text-gold hover:text-gold-light transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+90 500 000 00 00"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground focus:outline-none focus:border-gold/30 transition-colors duration-200 appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select subject</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell us about your project, goals, and timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/8 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-gold/30 transition-colors duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === "sending"}
                    className={cn(
                      "group flex items-center justify-center gap-2.5 w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300",
                      formState === "sending"
                        ? "bg-gold/60 text-black/60 cursor-not-allowed"
                        : "bg-gold text-black hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.01]"
                    )}
                  >
                    {formState === "sending" ? (
                      <>Sending...</>
                    ) : (
                      <>
                        Send Message
                        <Send size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-muted-foreground/50">
                    We respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

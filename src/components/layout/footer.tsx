"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Logo } from "@/components/shared/logo";
import { SITE_EMAIL, SITE_PHONE, SOCIAL_LINKS } from "@/lib/constants";
import { ExternalLink, Mail, Phone } from "lucide-react";

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
import { cn } from "@/lib/utils";
import { type Locale } from "@/lib/constants";

const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.81a8.18 8.18 0 004.78 1.54V6.9a4.85 4.85 0 01-1.01-.21z"/>
  </svg>
);

interface FooterProps {
  locale: Locale;
}

const footerLinks = {
  company: [
    { href: "/about",        key: "nav.about" },
    { href: "/portfolio",    key: "nav.portfolio" },
    { href: "/case-studies", key: "nav.caseStudies" },
    { href: "/pricing",      key: "nav.pricing" },
    { href: "/blog",         key: "nav.blog" },
  ],
  services: [
    { href: "/services/web-development",   key: "nav.webDevelopment" },
    { href: "/services/branding",          key: "nav.branding" },
    { href: "/services/digital-marketing", key: "nav.digitalMarketing" },
    { href: "/services/social-media",      key: "nav.socialMedia" },
    { href: "/ai-solutions",               key: "nav.aiSolutions" },
  ],
  legal: [
    { href: "/privacy",  key: "footer.privacy" },
    { href: "/terms",    key: "footer.terms" },
    { href: "/cookies",  key: "footer.cookies" },
  ],
};

export function Footer({ locale }: FooterProps) {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/6 bg-surface overflow-hidden">
      {/* Subtle background glow */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
      />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gold/3 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-14 lg:py-16">

          {/* Brand column — spans 2 cols on lg */}
          <div className="lg:col-span-2 space-y-5">
            <Logo size="lg" />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>

            {/* Contact */}
            <div className="space-y-2.5 pt-1">
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-gold transition-colors duration-200 group"
              >
                <Mail size={14} className="text-gold/60 group-hover:text-gold transition-colors" />
                {SITE_EMAIL}
              </a>
              <a
                href={`tel:${SITE_PHONE.replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-gold transition-colors duration-200 group"
              >
                <Phone size={14} className="text-gold/60 group-hover:text-gold transition-colors" />
                {SITE_PHONE}
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-9 h-9 rounded-xl border border-white/8 flex items-center justify-center",
                  "text-muted-foreground hover:text-foreground hover:border-gold/30 hover:bg-gold/5",
                  "transition-all duration-200"
                )}
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-9 h-9 rounded-xl border border-white/8 flex items-center justify-center",
                  "text-muted-foreground hover:text-foreground hover:border-gold/30 hover:bg-gold/5",
                  "transition-all duration-200"
                )}
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Company links */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/80">
              {t("footer.company")}
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={`/${locale}${href}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/80">
              {t("footer.services")}
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={`/${locale}${href}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold/80">
              {t("footer.connect")}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                >
                  {t("nav.contact")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/book-meeting`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                >
                  {t("nav.bookMeeting")}
                </Link>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold transition-colors duration-150"
                >
                  Instagram <ExternalLink size={11} />
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold transition-colors duration-150"
                >
                  TikTok <ExternalLink size={11} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-xs text-muted-foreground">
          <p>
            © {year} Target Agency. {t("footer.allRights")}
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.legal.map(({ href, key }) => (
              <Link
                key={href}
                href={`/${locale}${href}`}
                className="hover:text-foreground transition-colors duration-150"
              >
                {t(key)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

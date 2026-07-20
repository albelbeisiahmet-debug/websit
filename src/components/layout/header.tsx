"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";
import { LOCALE_NAMES, RTL_LOCALES, type Locale } from "@/lib/constants";

// ── Types ──────────────────────────────────────
interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

// ── Variants ──────────────────────────────────
// Typed cubic bezier tuples required by Framer Motion v12
const EASE_LUXURY   = [0.16, 1, 0.3, 1]   as [number, number, number, number];
const EASE_IN_EXPO  = [0.87, 0, 0.13, 1]  as [number, number, number, number];

const mobileMenuVariants = {
  closed: { opacity: 0, x: "100%" },
  open:   { opacity: 1, x: "0%",   transition: { type: "tween" as const, duration: 0.35, ease: EASE_LUXURY } },
  exit:   { opacity: 0, x: "100%", transition: { type: "tween" as const, duration: 0.25, ease: EASE_IN_EXPO } },
};

const dropdownVariants = {
  hidden:  { opacity: 0, y: -6, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1,    transition: { duration: 0.2,  ease: EASE_LUXURY } },
  exit:    { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.15 } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.06, duration: 0.35, ease: EASE_LUXURY },
  }),
};

// ── Language Switcher ──────────────────────────
function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const getLocalizedPath = (locale: string) => {
    const segments = pathname.split("/").filter(Boolean);
    const current = segments[0];
    const isLocale = ["en", "tr", "ar"].includes(current);
    const rest = isLocale ? segments.slice(1) : segments;
    return `/${locale}${rest.length ? "/" + rest.join("/") : ""}`;
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-medium",
          "text-muted-foreground hover:text-foreground transition-colors duration-200",
          "border border-transparent hover:border-white/10 hover:bg-white/5"
        )}
        aria-label="Switch language"
        aria-expanded={open}
      >
        <Globe size={14} className="text-gold/70" />
        <span className="uppercase tracking-wider text-xs font-semibold">
          {currentLocale}
        </span>
        <ChevronDown
          size={12}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "absolute top-full mt-2 w-32 glass rounded-xl overflow-hidden z-50",
              "border border-white/8 shadow-2xl",
              currentLocale === "ar" ? "right-0" : "right-0"
            )}
          >
            {(["en", "tr", "ar"] as Locale[]).map((locale) => (
              <Link
                key={locale}
                href={getLocalizedPath(locale)}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 px-3.5 py-2.5 text-sm transition-all duration-150",
                  locale === currentLocale
                    ? "text-gold bg-gold/10 font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <span className="text-base leading-none">
                  {locale === "en" ? "🇬🇧" : locale === "tr" ? "🇹🇷" : "🇸🇦"}
                </span>
                <span className="font-medium">{LOCALE_NAMES[locale]}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Desktop Nav Link ───────────────────────────
function NavLink({
  item,
  locale,
  isActive,
}: {
  item: NavItem;
  locale: string;
  isActive: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item.children) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [item.children]);

  if (item.children) {
    return (
      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "flex items-center gap-1 text-sm font-medium transition-colors duration-200 py-1",
            isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {item.label}
          <ChevronDown
            size={13}
            className={cn("transition-transform duration-200 mt-0.5", open && "rotate-180")}
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 glass rounded-xl overflow-hidden z-50 border border-white/8 shadow-2xl"
            >
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={`/${locale}${child.href}`}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-150"
                >
                  {child.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={`/${locale}${item.href}`}
      className={cn(
        "relative text-sm font-medium transition-colors duration-200 py-1 group",
        isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {item.label}
      <span
        className={cn(
          "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ease-luxury",
          isActive ? "w-full" : "w-0 group-hover:w-full"
        )}
      />
    </Link>
  );
}

// ── Main Header ─────────────────────────────────
export function Header({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const { scrolled } = useScroll(40);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRTL = RTL_LOCALES.includes(locale as Locale);

  const navItems: NavItem[] = [
    { label: t("about"),     href: "/about" },
    {
      label: t("services"),
      href: "/services",
      children: [
        { label: t("webDevelopment"),  href: "/services/web-development" },
        { label: t("branding"),        href: "/services/branding" },
        { label: t("digitalMarketing"),href: "/services/digital-marketing" },
        { label: t("socialMedia"),     href: "/services/social-media" },
        { label: t("aiSolutions"),     href: "/ai-solutions" },
      ],
    },
    { label: t("portfolio"),  href: "/portfolio" },
    { label: t("pricing"),    href: "/pricing" },
    { label: t("blog"),       href: "/blog" },
    { label: t("contact"),    href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === `/${locale}` || pathname === `/${locale}/`;
    return pathname.startsWith(`/${locale}${href}`);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-luxury",
          scrolled
            ? "glass border-b border-white/6 shadow-[0_4px_32px_rgba(0,0,0,0.4)]"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={cn("flex items-center h-16 md:h-18 gap-8", isRTL && "flex-row-reverse")}>

            {/* Logo */}
            <Logo size="md" />

            {/* Desktop nav */}
            <nav
              className={cn(
                "hidden lg:flex items-center gap-6 flex-1",
                isRTL ? "flex-row-reverse" : ""
              )}
              aria-label="Main navigation"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  locale={locale}
                  isActive={isActive(item.href)}
                />
              ))}
            </nav>

            {/* Right side actions */}
            <div className={cn("hidden lg:flex items-center gap-3 ml-auto", isRTL && "mr-auto ml-0 flex-row-reverse")}>
              <LanguageSwitcher currentLocale={locale} />

              <div className="w-px h-4 bg-white/10" />

              <Link
                href={`/${locale}/book-meeting`}
                className={cn(
                  "group relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold",
                  "bg-gold text-black transition-all duration-300 ease-luxury",
                  "hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] hover:scale-[1.03]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                )}
              >
                <span className="relative z-10">{t("bookMeeting")}</span>
                <motion.span
                  className="absolute inset-0 rounded-full bg-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden
                />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={cn(
                "lg:hidden ml-auto p-2 rounded-lg text-muted-foreground hover:text-foreground",
                "hover:bg-white/5 transition-colors duration-200",
                isRTL && "ml-0 mr-auto"
              )}
              onClick={() => setMobileOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={mobileOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Menu ────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              key="panel"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className={cn(
                "fixed top-0 bottom-0 z-50 w-[min(85vw,380px)]",
                "bg-surface border-l border-white/8 shadow-2xl lg:hidden",
                "flex flex-col overflow-y-auto",
                isRTL ? "left-0" : "right-0"
              )}
              dir={isRTL ? "rtl" : "ltr"}
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/6">
                <Logo size="sm" markOnly={false} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                  aria-label={t("closeMenu")}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 px-4 py-6 space-y-1" aria-label="Mobile navigation">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    custom={i}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={`/${locale}${item.href}`}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-150",
                        isActive(item.href)
                          ? "text-gold bg-gold/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                      )}
                    >
                      {item.label}
                    </Link>

                    {/* Submenu items */}
                    {item.children && (
                      <div className="ml-4 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={`/${locale}${child.href}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-150"
                          >
                            <span className="w-1 h-1 rounded-full bg-gold/50" />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>

              {/* Mobile bottom actions */}
              <div className="px-4 py-6 border-t border-white/6 space-y-3">
                {/* Language switcher mobile */}
                <div className="flex items-center gap-2 px-4 py-2">
                  <Globe size={14} className="text-gold/60" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                    {tCommon("language")}
                  </span>
                </div>
                <div className="flex gap-2 px-2">
                  {(["en", "tr", "ar"] as Locale[]).map((loc) => {
                    const segments = pathname.split("/").filter(Boolean);
                    const isLocSeg = ["en", "tr", "ar"].includes(segments[0]);
                    const rest = isLocSeg ? segments.slice(1) : segments;
                    const path = `/${loc}${rest.length ? "/" + rest.join("/") : ""}`;
                    return (
                      <Link
                        key={loc}
                        href={path}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex-1 py-2 rounded-lg text-xs font-semibold text-center uppercase tracking-wider transition-all duration-150",
                          loc === locale
                            ? "bg-gold text-black"
                            : "border border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20"
                        )}
                      >
                        {LOCALE_NAMES[loc]}
                      </Link>
                    );
                  })}
                </div>

                {/* CTA */}
                <Link
                  href={`/${locale}/book-meeting`}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-3.5 rounded-xl bg-gold text-black text-center font-semibold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] transition-all duration-300"
                >
                  {t("bookMeeting")}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface LogoProps {
  className?: string;
  markOnly?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizes = {
  sm: { mark: 28, text: "text-sm" },
  md: { mark: 36, text: "text-base" },
  lg: { mark: 48, text: "text-lg" },
};

export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.143)}
      viewBox="0 0 280 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="lm-gold-main"
          x1="50" y1="275" x2="230" y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%"   stopColor="#9A7214" />
          <stop offset="25%"  stopColor="#C9A227" />
          <stop offset="55%"  stopColor="#F0D060" />
          <stop offset="80%"  stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#E8C84A" />
        </linearGradient>
        <linearGradient
          id="lm-gold-diamond"
          x1="80" y1="250" x2="200" y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%"   stopColor="#B8941E" />
          <stop offset="40%"  stopColor="#D4AF37" />
          <stop offset="70%"  stopColor="#ECD04E" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>

      {/* Arrow shaft */}
      <line
        x1="50"  y1="275"
        x2="210" y2="42"
        stroke="url(#lm-gold-main)"
        strokeWidth="13"
        strokeLinecap="butt"
      />

      {/* Diamond outline */}
      <path
        d="M140,79 L202,168 L140,257 L78,168 Z"
        stroke="url(#lm-gold-diamond)"
        strokeWidth="13"
        strokeLinejoin="miter"
      />

      {/* Arrowhead */}
      <polygon
        points="230,30 223.6,72.4 191.4,48.8"
        fill="url(#lm-gold-main)"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Logo({ className, markOnly = false, size = "md", href }: LogoProps) {
  const { mark: markSize, text: textClass } = sizes[size];
  const pathname = usePathname();

  // Derive locale prefix from current path
  const localeMatch = pathname.match(/^\/(en|tr|ar)/);
  const localePrefix = localeMatch ? localeMatch[0] : "/en";
  const logoHref = href ?? localePrefix;

  return (
    <Link
      href={logoHref}
      className={cn(
        "inline-flex items-center gap-2.5 group select-none focus-visible:outline-none",
        className
      )}
      aria-label="Target Agency — Home"
    >
      <div className="relative shrink-0 transition-transform duration-300 ease-luxury group-hover:scale-105">
        <LogoMark size={markSize} />
      </div>

      {!markOnly && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-bold tracking-[0.08em] uppercase text-gold transition-colors duration-200",
              textClass
            )}
          >
            Target
          </span>
          <span
            className={cn(
              "font-display font-light tracking-[0.18em] uppercase text-foreground/80 transition-colors duration-200",
              size === "sm" ? "text-[0.6rem]" : size === "md" ? "text-[0.7rem]" : "text-xs"
            )}
          >
            Agency
          </span>
        </div>
      )}
    </Link>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { Menu, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminHeaderProps {
  onMenuClick: () => void;
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
}

const breadcrumbMap: Record<string, string> = {
  dashboard: "Dashboard",
  services: "Services",
  portfolio: "Portfolio",
  "case-studies": "Case Studies",
  blog: "Blog",
  categories: "Categories",
  testimonials: "Testimonials",
  faq: "FAQ",
  clients: "Clients",
  leads: "Leads",
  bookings: "Bookings",
  messages: "Messages",
  newsletter: "Newsletter",
  team: "Team",
  careers: "Careers",
  pricing: "Pricing",
  media: "Media Library",
  settings: "Website Settings",
  seo: "SEO Manager",
  "ai-settings": "AI Settings",
  languages: "Languages",
  theme: "Theme",
  activity: "Activity Logs",
};

export function AdminHeader({ onMenuClick, user }: AdminHeaderProps) {
  const pathname = usePathname();
  const segments = pathname.replace("/admin/", "").split("/").filter(Boolean);
  const currentPage = segments[0];
  const pageLabel = breadcrumbMap[currentPage] ?? "Dashboard";

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "SA";

  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-white/6 bg-[#0A0A0A] px-5">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors md:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">Admin</span>
        <span className="text-muted-foreground/40">/</span>
        <span className="font-medium text-foreground">{pageLabel}</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-1">
        <button className="relative rounded-lg p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
          <Bell size={16} />
        </button>
      </div>

      {/* User avatar */}
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full",
          "bg-gold/15 border border-gold/20",
          "text-[11px] font-bold text-gold"
        )}
      >
        {initials}
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Briefcase,
  FolderOpen,
  BookOpen,
  FileText,
  Tag,
  Star,
  HelpCircle,
  Users,
  Target,
  Calendar,
  MessageSquare,
  Mail,
  User,
  Building2,
  DollarSign,
  Settings,
  Search,
  Bot,
  Globe,
  Palette,
  Activity,
  LogOut,
  X,
  Image as ImageIcon,
  Sparkles,
  PenLine,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navGroups = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Services", href: "/admin/services", icon: Briefcase },
      { label: "Portfolio", href: "/admin/portfolio", icon: FolderOpen },
      { label: "Case Studies", href: "/admin/case-studies", icon: BookOpen },
      { label: "Blog", href: "/admin/blog", icon: FileText },
      { label: "Categories", href: "/admin/categories", icon: Tag },
      { label: "Testimonials", href: "/admin/testimonials", icon: Star },
      { label: "FAQ", href: "/admin/faq", icon: HelpCircle },
    ],
  },
  {
    label: "CRM",
    items: [
      { label: "Clients", href: "/admin/clients", icon: Users },
      { label: "Leads", href: "/admin/leads", icon: Target },
      { label: "Bookings", href: "/admin/bookings", icon: Calendar },
      { label: "Messages", href: "/admin/messages", icon: MessageSquare },
      { label: "Newsletter", href: "/admin/newsletter", icon: Mail },
    ],
  },
  {
    label: "Management",
    items: [
      { label: "Team", href: "/admin/team", icon: User },
      { label: "Careers", href: "/admin/careers", icon: Building2 },
      { label: "Pricing", href: "/admin/pricing", icon: DollarSign },
      { label: "Media Library", href: "/admin/media", icon: ImageIcon },
    ],
  },
  {
    label: "AI Workspace",
    items: [
      { label: "AI Hub", href: "/admin/ai", icon: Bot },
      { label: "AI Chat", href: "/admin/ai/chat", icon: MessageSquare },
      { label: "Content Writer", href: "/admin/ai/content", icon: Sparkles },
      { label: "Blog Writer", href: "/admin/ai/blog", icon: PenLine },
      { label: "SEO Assistant", href: "/admin/ai/seo", icon: Search },
      { label: "Quote Generator", href: "/admin/ai/quote", icon: FileText },
      { label: "Website Analyzer", href: "/admin/ai/analyzer", icon: Globe },
      { label: "Marketing AI", href: "/admin/ai/marketing", icon: TrendingUp },
    ],
  },
  {
    label: "Settings",
    items: [
      { label: "Website Settings", href: "/admin/settings", icon: Settings },
      { label: "SEO Manager", href: "/admin/seo", icon: Search },
      { label: "AI Settings", href: "/admin/ai-settings", icon: Bot },
      { label: "Languages", href: "/admin/languages", icon: Globe },
      { label: "Theme", href: "/admin/theme", icon: Palette },
      { label: "Activity Logs", href: "/admin/activity", icon: Activity },
    ],
  },
];

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-60 flex-col",
          "bg-sidebar border-r border-sidebar-border",
          "transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
          "md:relative md:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="flex h-14 items-center gap-2.5 px-5 border-b border-sidebar-border shrink-0">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/10 border border-gold/20">
            <div className="h-2.5 w-2.5 rounded-full bg-gold" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-[13px] text-sidebar-foreground tracking-tight">
              Target Agency
            </span>
            <span className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">
              Admin Panel
            </span>
          </div>
          <button
            onClick={onClose}
            className="ml-auto p-1 rounded text-muted-foreground hover:text-foreground md:hidden"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-none">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="mb-1.5 px-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/70">
                  {group.label}
                </span>
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const exactMatch = ["/admin/dashboard", "/admin/ai"].includes(item.href);
                  const isActive =
                    pathname === item.href ||
                    (!exactMatch && pathname.startsWith(item.href));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors duration-150",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-primary"
                          : "text-muted-foreground hover:bg-white/5 hover:text-sidebar-foreground"
                      )}
                    >
                      <Icon
                        size={15}
                        className={cn(
                          isActive
                            ? "text-sidebar-primary"
                            : "text-muted-foreground/70"
                        )}
                      />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User section */}
        <div className="shrink-0 border-t border-sidebar-border p-3">
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors duration-150"
          >
            <LogOut size={15} className="text-muted-foreground/70" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}

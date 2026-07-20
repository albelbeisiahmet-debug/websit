"use client";

import Link from "next/link";
import {
  Bot, Sparkles, PenLine, Search, TrendingUp, FileText, Globe, ArrowRight,
  MessageSquare, Zap
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";

const AI_TOOLS = [
  {
    href: "/admin/ai/chat",
    icon: Bot,
    label: "AI Chatbot",
    description: "General-purpose chat assistant. Ask questions, brainstorm ideas, get instant answers.",
    color: "text-gold",
    bg: "bg-gold/10 border-gold/20",
    badge: "General",
  },
  {
    href: "/admin/ai/marketing",
    icon: TrendingUp,
    label: "Marketing Assistant",
    description: "Campaign strategy, ad copy, email sequences, social calendars, and competitor analysis.",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
    badge: "Strategy",
  },
  {
    href: "/admin/ai/content",
    icon: Sparkles,
    label: "Content Generator",
    description: "Website copy, landing pages, service descriptions, and brand voice documentation.",
    color: "text-purple-400",
    bg: "bg-purple-400/10 border-purple-400/20",
    badge: "Copy",
  },
  {
    href: "/admin/ai/blog",
    icon: PenLine,
    label: "Blog Writer",
    description: "SEO-optimized articles, how-to guides, listicles, and thought leadership content.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
    badge: "Content",
  },
  {
    href: "/admin/ai/seo",
    icon: Search,
    label: "SEO Assistant",
    description: "Meta tags, keyword research, technical audits, and schema markup generation.",
    color: "text-orange-400",
    bg: "bg-orange-400/10 border-orange-400/20",
    badge: "SEO",
  },
  {
    href: "/admin/ai/quote",
    icon: FileText,
    label: "Quote Generator",
    description: "Professional project quotes with scope, timeline, pricing tiers, and terms.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10 border-cyan-400/20",
    badge: "Proposals",
  },
  {
    href: "/admin/ai/analyzer",
    icon: Globe,
    label: "Website Analyzer",
    description: "UX, SEO, performance, conversion, and content audit with actionable recommendations.",
    color: "text-pink-400",
    bg: "bg-pink-400/10 border-pink-400/20",
    badge: "Audit",
  },
];

const QUICK_TIPS = [
  { icon: MessageSquare, text: "Be specific — include context, audience, and tone for better output." },
  { icon: Zap, text: "Use prompt templates as a starting point and customize them." },
  { icon: PenLine, text: "Responses stream in real-time — no need to wait for completion." },
];

export default function AiHubPage() {
  return (
    <>
      <AdminPageHeader
        title="AI Workspace"
        description="7 specialized AI tools powered by Claude — from content to strategy."
      />

      {/* Tool Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {AI_TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.href} href={tool.href}
              className="group relative flex flex-col gap-4 rounded-2xl border border-white/8 bg-[#111111] p-5 hover:border-white/16 hover:bg-[#141414] transition-all duration-200">
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${tool.bg}`}>
                  <Icon size={18} className={tool.color} />
                </div>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${tool.bg} ${tool.color}`}>
                  {tool.badge}
                </span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{tool.label}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{tool.description}</p>
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${tool.color} opacity-0 group-hover:opacity-100 transition-opacity`}>
                Open tool <ArrowRight size={11} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Tips */}
      <div className="rounded-2xl border border-white/8 bg-[#111111] p-5">
        <h2 className="text-sm font-semibold mb-4">Tips for better results</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUICK_TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <div key={tip.text} className="flex gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Icon size={13} className="text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{tip.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

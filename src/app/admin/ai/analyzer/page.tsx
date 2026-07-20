"use client";

import { useState } from "react";
import { Globe, Loader2, AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AiChatInterface } from "@/components/admin/ai-chat-interface";
import { cn } from "@/lib/utils";

const AUDIT_AREAS = [
  { id: "ux", label: "UX & Design", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20" },
  { id: "seo", label: "SEO", color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/20" },
  { id: "performance", label: "Performance", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  { id: "conversion", label: "Conversion", color: "text-green-400", bg: "bg-green-400/10 border-green-400/20" },
  { id: "content", label: "Content", color: "text-pink-400", bg: "bg-pink-400/10 border-pink-400/20" },
  { id: "technical", label: "Technical", color: "text-cyan-400", bg: "bg-cyan-400/10 border-cyan-400/20" },
];

const SUGGESTIONS = [
  "Analyze targetagency.com.tr — focus on conversion optimization",
  "Analyze this landing page structure and give me a complete UX audit",
  "Review my homepage headline and CTA for clarity and conversion",
  "What technical SEO issues should I fix first on an e-commerce site?",
  "Analyze the mobile experience of a typical SaaS pricing page",
];

export default function WebsiteAnalyzerPage() {
  const [focusAreas, setFocusAreas] = useState<string[]>([]);

  function toggleArea(id: string) {
    setFocusAreas((p) =>
      p.includes(id) ? p.filter((a) => a !== id) : [...p, id]
    );
  }

  const systemPromptOverride = focusAreas.length > 0
    ? `You are a website audit expert. Focus this analysis primarily on: ${focusAreas.map((a) => AUDIT_AREAS.find((x) => x.id === a)?.label).join(", ")}. Still cover all areas but give more depth to the selected focus areas. Use emoji ratings (✅ Good, ⚠️ Needs Work, 🚨 Critical). Format with clear headers and bullet points.`
    : undefined;

  return (
    <>
      <AdminPageHeader
        title="Website Analyzer"
        description="Complete website audits: UX, SEO, performance, conversion, and technical."
      />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4" style={{ height: "calc(100vh - 200px)", minHeight: 560 }}>
        {/* Sidebar */}
        <aside className="xl:col-span-1 space-y-4">
          {/* Focus areas */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] p-4">
            <p className="text-xs font-medium text-muted-foreground mb-1">Focus Areas</p>
            <p className="text-[10px] text-muted-foreground/50 mb-3">Select areas to emphasize (optional)</p>
            <div className="space-y-1.5">
              {AUDIT_AREAS.map((area) => (
                <button key={area.id} onClick={() => toggleArea(area.id)}
                  className={cn(
                    "w-full rounded-xl px-3 py-2 text-xs text-left transition-colors border",
                    focusAreas.includes(area.id)
                      ? `${area.bg} ${area.color}`
                      : "bg-white/3 border-transparent text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}>
                  {area.label}
                </button>
              ))}
            </div>
            {focusAreas.length > 0 && (
              <button onClick={() => setFocusAreas([])}
                className="mt-3 w-full text-[10px] text-muted-foreground/60 hover:text-muted-foreground transition-colors">
                Clear selection
              </button>
            )}
          </div>

          {/* Legend */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] p-4 space-y-2">
            <p className="text-xs font-medium text-muted-foreground mb-2">Rating Legend</p>
            {[
              { icon: CheckCircle, color: "text-emerald-400", label: "Good — no action needed" },
              { icon: AlertTriangle, color: "text-amber-400", label: "Needs Work — improve soon" },
              { icon: AlertCircle, color: "text-red-400", label: "Critical — fix immediately" },
            ].map(({ icon: Icon, color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={12} className={color} />
                <p className="text-[11px] text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </aside>

        {/* Chat */}
        <div className="xl:col-span-3 rounded-2xl border border-white/8 bg-[#111111] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-pink-400/20 border border-pink-400/30 flex items-center justify-center">
              <Globe size={12} className="text-pink-400" />
            </div>
            <span className="text-xs font-medium">Website Analyzer</span>
            {focusAreas.length > 0 && (
              <span className="ml-auto text-[10px] text-pink-400 bg-pink-400/10 border border-pink-400/20 rounded-full px-2 py-0.5">
                {focusAreas.length} focus area{focusAreas.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>
          <AiChatInterface
            key={focusAreas.join(",")}
            type="analyzer"
            systemPrompt={systemPromptOverride}
            placeholder="Enter a URL or describe the website/page you want audited…"
            welcomeMessage="I perform comprehensive website audits. Give me a URL or describe a page and I'll analyze UX, SEO, performance, conversion, content, and technical aspects with specific recommendations."
            suggestions={SUGGESTIONS}
            maxTokens={4096}
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}

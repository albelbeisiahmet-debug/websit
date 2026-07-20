"use client";

import { useState } from "react";
import { TrendingUp, ChevronRight } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AiChatInterface } from "@/components/admin/ai-chat-interface";
import { PROMPT_TEMPLATES } from "@/lib/ai-prompts";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "Create a Google Ads campaign for a web development agency targeting small businesses",
  "Write a 5-email welcome sequence for leads who downloaded a free SEO guide",
  "Build a 30-day Instagram content calendar for a luxury real estate brand",
  "Analyze the marketing strengths and weaknesses of a typical boutique agency",
  "What KPIs should I track for a B2B content marketing campaign?",
];

export default function MarketingAssistantPage() {
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);

  function useTemplate(prompt: string, id: string) {
    setActiveTemplate(id);
    return prompt;
  }

  return (
    <>
      <AdminPageHeader
        title="Marketing Assistant"
        description="Campaign strategies, ad copy, email sequences, and social media planning."
      />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4" style={{ height: "calc(100vh - 200px)", minHeight: 560 }}>
        {/* Templates */}
        <aside className="xl:col-span-1 rounded-2xl border border-white/8 bg-[#111111] overflow-y-auto">
          <div className="px-4 py-3 border-b border-white/8">
            <p className="text-xs font-medium text-muted-foreground">Prompt Templates</p>
          </div>
          <div className="p-3 space-y-1">
            {PROMPT_TEMPLATES.marketing.map((t) => (
              <button key={t.id} onClick={() => setActiveTemplate(t.id)}
                className={cn(
                  "w-full rounded-xl px-3 py-2.5 text-left transition-colors group flex items-center justify-between",
                  activeTemplate === t.id
                    ? "bg-blue-400/10 border border-blue-400/20"
                    : "hover:bg-white/4 border border-transparent"
                )}>
                <span className="text-xs text-foreground">{t.label}</span>
                <ChevronRight size={12} className="text-muted-foreground opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </aside>

        {/* Chat */}
        <div className="xl:col-span-3 rounded-2xl border border-white/8 bg-[#111111] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-blue-400/20 border border-blue-400/30 flex items-center justify-center">
              <TrendingUp size={12} className="text-blue-400" />
            </div>
            <span className="text-xs font-medium">Marketing Assistant</span>
            {activeTemplate && (
              <span className="ml-auto text-[10px] text-blue-400 bg-blue-400/10 border border-blue-400/20 rounded-full px-2 py-0.5">
                Template active
              </span>
            )}
          </div>
          <AiChatInterface
            type="marketing"
            placeholder="Describe what you need — a campaign, ad copy, email sequence…"
            welcomeMessage="I'm your marketing strategy expert. Ask me to create campaigns, write ad copy, plan social media content, or analyze competitors."
            suggestions={SUGGESTIONS}
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}

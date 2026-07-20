"use client";

import { useState } from "react";
import { Search, ChevronRight, Copy, Check } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AiChatInterface } from "@/components/admin/ai-chat-interface";
import { PROMPT_TEMPLATES } from "@/lib/ai-prompts";
import { cn } from "@/lib/utils";

const SEO_TOOLS = [
  { id: "meta", label: "Meta Tags", desc: "Title & description generator" },
  { id: "keywords", label: "Keywords", desc: "Research & clusters" },
  { id: "audit", label: "Tech Audit", desc: "Checklist & fixes" },
  { id: "schema", label: "Schema Markup", desc: "JSON-LD generator" },
  { id: "content", label: "Content Brief", desc: "Topic brief builder" },
  { id: "local", label: "Local SEO", desc: "Citations & GMB" },
];

const SUGGESTIONS = [
  "Generate title tags and meta descriptions for our 5 main service pages",
  "Do keyword research for a web development agency targeting startups",
  "Create a technical SEO checklist for a Next.js e-commerce site",
  "Generate JSON-LD schema markup for our digital marketing agency",
  "Write a content brief for 'best digital marketing agencies in Istanbul'",
];

export default function SeoAssistantPage() {
  const [activeTool, setActiveTool] = useState("meta");
  const [lastOutput, setLastOutput] = useState("");
  const [copied, setCopied] = useState(false);

  function copyOutput() {
    if (!lastOutput) return;
    navigator.clipboard.writeText(lastOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const tool = SEO_TOOLS.find((t) => t.id === activeTool);
  const systemPromptOverride = activeTool === "schema"
    ? "You are an SEO expert specializing in structured data. When generating schema markup, always output valid JSON-LD wrapped in <script> tags. Explain what each property does."
    : undefined;

  return (
    <>
      <AdminPageHeader
        title="SEO Assistant"
        description="Meta tags, keywords, technical audits, and schema markup."
        action={
          lastOutput ? (
            <button onClick={copyOutput}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy output"}
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4" style={{ height: "calc(100vh - 200px)", minHeight: 560 }}>
        {/* Sidebar */}
        <aside className="xl:col-span-1 space-y-4 overflow-y-auto">
          {/* Tool selector */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/8">
              <p className="text-xs font-medium text-muted-foreground">SEO Tools</p>
            </div>
            <div className="p-3 space-y-1">
              {SEO_TOOLS.map((t) => (
                <button key={t.id} onClick={() => setActiveTool(t.id)}
                  className={cn(
                    "w-full rounded-xl px-3 py-2.5 text-left transition-colors",
                    activeTool === t.id
                      ? "bg-orange-400/10 border border-orange-400/20"
                      : "hover:bg-white/4 border border-transparent"
                  )}>
                  <p className={cn("text-xs font-medium", activeTool === t.id ? "text-orange-400" : "text-foreground")}>{t.label}</p>
                  <p className="text-[10px] text-muted-foreground/60 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt templates */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/8">
              <p className="text-xs font-medium text-muted-foreground">Templates</p>
            </div>
            <div className="p-3 space-y-1">
              {PROMPT_TEMPLATES.seo.map((t) => (
                <button key={t.id}
                  className="w-full rounded-xl px-3 py-2 text-left group flex items-center justify-between hover:bg-white/4 border border-transparent transition-colors">
                  <span className="text-xs text-foreground">{t.label}</span>
                  <ChevronRight size={12} className="text-muted-foreground opacity-0 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Chat */}
        <div className="xl:col-span-3 rounded-2xl border border-white/8 bg-[#111111] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-orange-400/20 border border-orange-400/30 flex items-center justify-center">
              <Search size={12} className="text-orange-400" />
            </div>
            <span className="text-xs font-medium">SEO Assistant</span>
            {tool && (
              <span className="ml-auto text-[10px] text-orange-400 bg-orange-400/10 border border-orange-400/20 rounded-full px-2 py-0.5">
                {tool.label}
              </span>
            )}
          </div>
          <AiChatInterface
            key={activeTool}
            type="seo"
            systemPrompt={systemPromptOverride}
            placeholder="What SEO task can I help with? Mention your website/business for specific advice."
            welcomeMessage="I'm your SEO specialist. I can generate meta tags, research keywords, audit technical issues, create schema markup, and build content briefs."
            suggestions={SUGGESTIONS}
            onComplete={(text) => setLastOutput(text)}
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}

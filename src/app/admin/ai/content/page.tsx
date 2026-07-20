"use client";

import { useState } from "react";
import { Sparkles, ChevronRight, Copy, Check } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AiChatInterface } from "@/components/admin/ai-chat-interface";
import { PROMPT_TEMPLATES } from "@/lib/ai-prompts";
import { cn } from "@/lib/utils";

const TONE_OPTIONS = ["Professional", "Friendly", "Formal", "Creative", "Persuasive", "Minimalist"];

const SUGGESTIONS = [
  "Write a hero section for a web development agency targeting startups",
  "Create an About page for a digital marketing agency with 10 years experience",
  "Write 3 CTA button variations for a free consultation booking page",
  "Create a service page for 'Social Media Management' for luxury brands",
  "Write a footer tagline for an agency focused on results and growth",
];

export default function ContentGeneratorPage() {
  const [selectedTone, setSelectedTone] = useState("Professional");
  const [lastOutput, setLastOutput] = useState("");
  const [copied, setCopied] = useState(false);

  function copyOutput() {
    if (!lastOutput) return;
    navigator.clipboard.writeText(lastOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const systemPrompt = `You are a professional copywriter. Default tone: ${selectedTone}. Always write ready-to-use copy without meta-commentary or explanations unless asked.`;

  return (
    <>
      <AdminPageHeader
        title="Content Generator"
        description="Website copy, landing pages, service descriptions, and brand voice."
        action={
          lastOutput ? (
            <button onClick={copyOutput}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy last output"}
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4" style={{ height: "calc(100vh - 200px)", minHeight: 560 }}>
        {/* Controls sidebar */}
        <aside className="xl:col-span-1 space-y-4 overflow-y-auto">
          {/* Tone */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] p-4">
            <p className="text-xs font-medium text-muted-foreground mb-3">Tone</p>
            <div className="flex flex-wrap gap-1.5">
              {TONE_OPTIONS.map((t) => (
                <button key={t} onClick={() => setSelectedTone(t)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs transition-colors",
                    selectedTone === t
                      ? "bg-purple-400/20 border border-purple-400/30 text-purple-400"
                      : "bg-white/5 border border-white/8 text-muted-foreground hover:text-foreground"
                  )}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/8">
              <p className="text-xs font-medium text-muted-foreground">Templates</p>
            </div>
            <div className="p-3 space-y-1">
              {PROMPT_TEMPLATES.content.map((t) => (
                <button key={t.id}
                  className="w-full rounded-xl px-3 py-2 text-left transition-colors group flex items-center justify-between hover:bg-white/4 border border-transparent">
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
            <div className="w-6 h-6 rounded-full bg-purple-400/20 border border-purple-400/30 flex items-center justify-center">
              <Sparkles size={12} className="text-purple-400" />
            </div>
            <span className="text-xs font-medium">Content Generator</span>
            <span className="ml-auto text-[10px] text-purple-400 bg-purple-400/10 border border-purple-400/20 rounded-full px-2 py-0.5">
              Tone: {selectedTone}
            </span>
          </div>
          <AiChatInterface
            type="content"
            systemPrompt={systemPrompt}
            placeholder="Describe the copy you need — page type, audience, key message…"
            welcomeMessage="I generate professional website copy and marketing content. Tell me what you need and I'll write it, ready to use."
            suggestions={SUGGESTIONS}
            onComplete={(text) => setLastOutput(text)}
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}

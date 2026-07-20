"use client";

import { useState } from "react";
import { PenLine, ChevronRight, Download, Send } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AiChatInterface } from "@/components/admin/ai-chat-interface";
import { PROMPT_TEMPLATES } from "@/lib/ai-prompts";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const WORD_COUNTS = ["Short (500w)", "Standard (1000w)", "Long (2000w)", "Deep Dive (3000w)"];
const SUGGESTIONS = [
  "Write a guide: 'How to choose the right digital marketing agency in 2025'",
  "Write a listicle: '10 website design trends redefining user experience'",
  "Write a thought leadership piece: 'Why most brands fail at content marketing'",
  "Write a case study about tripling a client's organic traffic in 90 days",
  "Write an SEO article: 'Complete guide to local SEO for small businesses'",
];

export default function BlogWriterPage() {
  const [wordCount, setWordCount] = useState("Standard (1000w)");
  const [lastArticle, setLastArticle] = useState("");

  async function saveAsBlogDraft(content: string) {
    if (!content) return;
    const lines = content.split("\n");
    const title = lines.find((l) => l.startsWith("# "))?.replace("# ", "") ?? "AI Generated Post";
    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: { en: title, tr: "", ar: "" },
          slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
          excerpt: { en: lines.slice(1, 4).join(" ").slice(0, 200), tr: "", ar: "" },
          content: { en: content, tr: "", ar: "" },
          status: "DRAFT",
        }),
      });
      if (res.ok) {
        toast.success("Saved as blog draft");
      }
    } catch {
      toast.error("Failed to save draft");
    }
  }

  const systemPrompt = `You are an expert blog writer for a digital marketing agency. Write in clean Markdown. Target length: ${wordCount}. Always start with a # H1 heading. Use H2/H3 for sections.`;

  return (
    <>
      <AdminPageHeader
        title="Blog Writer"
        description="SEO-optimized articles, guides, and thought leadership content."
        action={
          lastArticle ? (
            <button onClick={() => saveAsBlogDraft(lastArticle)}
              className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
              <Send size={14} /> Save as Draft
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4" style={{ height: "calc(100vh - 200px)", minHeight: 560 }}>
        {/* Sidebar */}
        <aside className="xl:col-span-1 space-y-4 overflow-y-auto">
          {/* Word count */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] p-4">
            <p className="text-xs font-medium text-muted-foreground mb-3">Article Length</p>
            <div className="space-y-1">
              {WORD_COUNTS.map((w) => (
                <button key={w} onClick={() => setWordCount(w)}
                  className={cn(
                    "w-full rounded-xl px-3 py-2 text-xs text-left transition-colors",
                    wordCount === w
                      ? "bg-emerald-400/10 border border-emerald-400/20 text-emerald-400"
                      : "bg-white/3 border border-transparent text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}>
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div className="rounded-2xl border border-white/8 bg-[#111111] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/8">
              <p className="text-xs font-medium text-muted-foreground">Content Types</p>
            </div>
            <div className="p-3 space-y-1">
              {PROMPT_TEMPLATES.blog.map((t) => (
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
            <div className="w-6 h-6 rounded-full bg-emerald-400/20 border border-emerald-400/30 flex items-center justify-center">
              <PenLine size={12} className="text-emerald-400" />
            </div>
            <span className="text-xs font-medium">Blog Writer</span>
            <span className="ml-auto text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">
              {wordCount}
            </span>
          </div>
          <AiChatInterface
            type="blog"
            systemPrompt={systemPrompt}
            placeholder="Describe the article you need — topic, keywords, target audience…"
            welcomeMessage="I write SEO-optimized blog posts, guides, and thought leadership content. Give me a topic and I'll write a complete, publication-ready article."
            suggestions={SUGGESTIONS}
            maxTokens={6000}
            onComplete={(text) => setLastArticle(text)}
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}

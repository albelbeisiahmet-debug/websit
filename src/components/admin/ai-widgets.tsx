"use client";

import { useState } from "react";
import Link from "next/link";
import { Bot, Sparkles, PenLine, Search, TrendingUp, FileText, Globe, Loader2, Send, ArrowRight } from "lucide-react";
import { useAiStream } from "@/hooks/use-ai-stream";
import { cn } from "@/lib/utils";

// ─── Quick Ask Widget ─────────────────────────────────────────
export function AiQuickAskWidget() {
  const { streaming, streamingText, messages, error, send } = useAiStream({
    type: "chat",
    maxTokens: 512,
  });
  const [input, setInput] = useState("");

  const lastAnswer = messages.filter((m) => m.role === "assistant").at(-1)?.content;
  const displayText = streaming ? streamingText : lastAnswer;

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || streaming) return;
    setInput("");
    send(text);
  }

  return (
    <div className="rounded-2xl border border-white/8 bg-[#111111] p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
            <Bot size={13} className="text-gold" />
          </div>
          <h3 className="text-sm font-semibold">Quick AI Ask</h3>
        </div>
        <Link href="/admin/ai/chat"
          className="text-[11px] text-muted-foreground hover:text-gold transition-colors flex items-center gap-1">
          Full chat <ArrowRight size={10} />
        </Link>
      </div>

      {displayText && (
        <div className="rounded-xl bg-[#0F0F0F] border border-white/6 px-3 py-3 text-xs text-muted-foreground leading-relaxed max-h-28 overflow-y-auto">
          {displayText}
          {streaming && <span className="inline-block w-1.5 h-3 bg-gold/60 animate-pulse ml-0.5 rounded-sm" />}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-400 bg-red-500/10 rounded-lg px-3 py-2">{error}</p>
      )}

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the AI anything…"
          className="flex-1 rounded-xl border border-white/10 bg-white/4 px-3 py-2 text-xs outline-none focus:border-gold/40 placeholder:text-muted-foreground/40 transition-colors"
        />
        <button type="submit" disabled={!input.trim() || streaming}
          className="w-8 h-8 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/30 disabled:opacity-40 transition-colors flex-shrink-0">
          {streaming ? <Loader2 size={12} className="animate-spin" /> : <Send size={12} />}
        </button>
      </form>
    </div>
  );
}

// ─── AI Tools Grid Widget ─────────────────────────────────────
export function AiToolsWidget() {
  const tools = [
    { href: "/admin/ai/chat", icon: Bot, label: "Chat", color: "text-gold", bg: "bg-gold/10" },
    { href: "/admin/ai/content", icon: Sparkles, label: "Content", color: "text-purple-400", bg: "bg-purple-400/10" },
    { href: "/admin/ai/blog", icon: PenLine, label: "Blog", color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { href: "/admin/ai/seo", icon: Search, label: "SEO", color: "text-orange-400", bg: "bg-orange-400/10" },
    { href: "/admin/ai/marketing", icon: TrendingUp, label: "Marketing", color: "text-blue-400", bg: "bg-blue-400/10" },
    { href: "/admin/ai/quote", icon: FileText, label: "Quote", color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { href: "/admin/ai/analyzer", icon: Globe, label: "Analyzer", color: "text-pink-400", bg: "bg-pink-400/10" },
  ];

  return (
    <div className="rounded-2xl border border-white/8 bg-[#111111] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">AI Tools</h3>
        <Link href="/admin/ai" className="text-[11px] text-muted-foreground hover:text-gold transition-colors flex items-center gap-1">
          View all <ArrowRight size={10} />
        </Link>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.href} href={tool.href}
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl hover:bg-white/4 border border-transparent hover:border-white/8 transition-all group">
              <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center", tool.bg)}>
                <Icon size={14} className={cn(tool.color)} />
              </div>
              <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">{tool.label}</span>
            </Link>
          );
        })}
        <Link href="/admin/ai"
          className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl hover:bg-white/4 border border-transparent hover:border-white/8 transition-all group">
          <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center">
            <Bot size={14} className="text-muted-foreground" />
          </div>
          <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">All</span>
        </Link>
      </div>
    </div>
  );
}

// ─── AI Content Generator Inline Widget ───────────────────────
export function AiContentWidget({ onInsert }: { onInsert?: (text: string) => void }) {
  const [prompt, setPrompt] = useState("");
  const { streaming, streamingText, messages, send, reset } = useAiStream({
    type: "content",
    maxTokens: 800,
    onComplete: (text) => onInsert?.(text),
  });

  const lastAnswer = messages.filter((m) => m.role === "assistant").at(-1)?.content;
  const displayText = streaming ? streamingText : lastAnswer;

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    const text = prompt.trim();
    if (!text || streaming) return;
    send(text);
  }

  return (
    <div className="rounded-xl border border-white/8 bg-[#0F0F0F] p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Sparkles size={13} className="text-purple-400" />
        <span className="text-xs font-medium">AI Content Helper</span>
      </div>

      {displayText && (
        <div className="rounded-lg bg-black/30 border border-white/6 px-3 py-2 text-xs text-muted-foreground leading-relaxed max-h-32 overflow-y-auto">
          {displayText}
          {streaming && <span className="inline-block w-1.5 h-3 bg-purple-400/60 animate-pulse ml-0.5 rounded-sm" />}
        </div>
      )}

      {displayText && !streaming && onInsert && (
        <button onClick={() => onInsert(displayText)}
          className="w-full rounded-lg bg-purple-400/10 border border-purple-400/20 text-purple-400 text-xs py-1.5 hover:bg-purple-400/20 transition-colors">
          Insert into editor
        </button>
      )}

      <form onSubmit={handleGenerate} className="flex gap-2">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the copy you need…"
          className="flex-1 rounded-lg border border-white/8 bg-white/3 px-2.5 py-1.5 text-xs outline-none focus:border-purple-400/30 placeholder:text-muted-foreground/30"
        />
        <button type="submit" disabled={!prompt.trim() || streaming}
          className="px-3 py-1.5 rounded-lg bg-purple-400/20 text-purple-400 text-xs font-medium hover:bg-purple-400/30 disabled:opacity-40 transition-colors flex-shrink-0">
          {streaming ? "…" : "Generate"}
        </button>
      </form>
    </div>
  );
}

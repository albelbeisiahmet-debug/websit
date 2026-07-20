"use client";

import { useRef, useEffect, useState } from "react";
import { Send, Square, RotateCcw, Copy, Check, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAiStream, type AiMessage } from "@/hooks/use-ai-stream";
import type { PromptType } from "@/lib/ai-prompts";

interface AiChatInterfaceProps {
  type: PromptType;
  placeholder?: string;
  welcomeMessage?: string;
  systemPrompt?: string;
  suggestions?: string[];
  maxTokens?: number;
  model?: string;
  className?: string;
  onSave?: (messages: AiMessage[], text: string) => void;
  onComplete?: (text: string) => void;
}

function MessageBubble({ msg, isStreaming }: { msg: AiMessage; isStreaming?: boolean }) {
  const [copied, setCopied] = useState(false);
  const isUser = msg.role === "user";

  function copyText() {
    navigator.clipboard.writeText(msg.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className={cn("group flex gap-3", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center mt-0.5">
          <Bot size={13} className="text-gold" />
        </div>
      )}

      <div className={cn("max-w-[78%] space-y-1", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed",
            isUser
              ? "bg-gold/15 border border-gold/20 text-foreground rounded-tr-sm"
              : "bg-[#1A1A1A] border border-white/8 text-foreground rounded-tl-sm"
          )}
        >
          {isStreaming ? (
            <span className="whitespace-pre-wrap">{msg.content}<span className="inline-block w-2 h-4 bg-gold/70 animate-pulse ml-0.5 rounded-sm" /></span>
          ) : (
            <pre className="whitespace-pre-wrap font-sans">{msg.content}</pre>
          )}
        </div>
        {!isUser && !isStreaming && (
          <button onClick={copyText}
            className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground px-1">
            {copied ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center mt-0.5">
          <User size={13} />
        </div>
      )}
    </div>
  );
}

export function AiChatInterface({
  type,
  placeholder = "Ask anything…",
  welcomeMessage,
  systemPrompt,
  suggestions = [],
  maxTokens,
  model,
  className,
  onSave,
  onComplete,
}: AiChatInterfaceProps) {
  const { messages, streaming, streamingText, error, send, stop, reset, clearError } = useAiStream({
    type,
    systemPrompt,
    maxTokens,
    model,
    onComplete: (text) => {
      onComplete?.(text);
      if (onSave) onSave([...messages, { role: "assistant", content: text }], text);
    },
  });

  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || streaming) return;
    setInput("");
    send(text);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  function handleSuggestion(s: string) {
    setInput(s);
    textareaRef.current?.focus();
  }

  const isEmpty = messages.length === 0 && !streamingText;

  return (
    <div className={cn("flex flex-col h-full min-h-[500px]", className)}>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center h-full gap-6 text-center py-12">
            <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
              <Bot size={24} className="text-gold" />
            </div>
            {welcomeMessage && (
              <p className="text-sm text-muted-foreground max-w-sm">{welcomeMessage}</p>
            )}
            {suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center max-w-md">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => handleSuggestion(s)}
                    className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-muted-foreground hover:bg-white/10 hover:text-foreground transition-colors text-left">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id ?? `${msg.role}-${msg.content.slice(0, 10)}`} msg={msg} />
            ))}
            {streaming && streamingText && (
              <MessageBubble msg={{ role: "assistant", content: streamingText }} isStreaming />
            )}
            {streaming && !streamingText && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                  <Bot size={13} className="text-gold" />
                </div>
                <div className="bg-[#1A1A1A] border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1 items-center h-4">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold/60 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {error && (
          <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
            <span className="flex-1">{error}</span>
            <button onClick={clearError} className="text-red-400/60 hover:text-red-400">✕</button>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-white/8 p-4">
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px";
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="w-full resize-none rounded-2xl border border-white/10 bg-[#1A1A1A] px-4 py-3 pr-12 text-sm outline-none focus:border-gold/40 placeholder:text-muted-foreground/40 min-h-[44px] max-h-[160px] transition-colors"
          />
          <div className="absolute right-2 bottom-2 flex gap-1">
            {messages.length > 0 && (
              <button type="button" onClick={reset}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/8 transition-colors">
                <RotateCcw size={13} />
              </button>
            )}
            {streaming ? (
              <button type="button" onClick={stop}
                className="w-8 h-8 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-colors">
                <Square size={13} />
              </button>
            ) : (
              <button type="submit" disabled={!input.trim()}
                className="w-8 h-8 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                <Send size={13} />
              </button>
            )}
          </div>
        </form>
        <p className="text-[10px] text-muted-foreground/40 mt-2 text-center">
          Shift+Enter for new line · Enter to send
        </p>
      </div>
    </div>
  );
}

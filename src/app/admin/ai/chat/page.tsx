"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bot, Plus, Trash2, Pin, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AiChatInterface } from "@/components/admin/ai-chat-interface";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "What digital marketing services should I prioritize for a new e-commerce brand?",
  "How do I calculate ROI on a social media campaign?",
  "Write me a 30-second elevator pitch for a web development agency.",
  "What are the top SEO ranking factors in 2025?",
  "Help me write a cold email template for enterprise outreach.",
];

interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  pinned: boolean;
  _count: { messages: number };
  messages: Array<{ role: string; content: string; createdAt: string }>;
}

export default function AiChatPage() {
  const qc = useQueryClient();
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const { data } = useQuery<{ conversations: Conversation[] }>({
    queryKey: ["ai-conversations", "chat"],
    queryFn: () => fetch("/api/ai/conversations?type=chat").then((r) => r.json()),
  });

  const conversations = data?.conversations ?? [];

  async function newConversation() {
    setActiveConvId(null);
  }

  async function deleteConversation(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    await fetch(`/api/ai/conversations/${id}`, { method: "DELETE" });
    qc.invalidateQueries({ queryKey: ["ai-conversations"] });
    if (activeConvId === id) setActiveConvId(null);
    toast.success("Conversation deleted");
  }

  async function pinConversation(id: string, pinned: boolean, e: React.MouseEvent) {
    e.stopPropagation();
    await fetch(`/api/ai/conversations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pinned: !pinned }),
    });
    qc.invalidateQueries({ queryKey: ["ai-conversations"] });
  }

  function handleSave() {
    qc.invalidateQueries({ queryKey: ["ai-conversations"] });
  }

  return (
    <>
      <AdminPageHeader
        title="AI Chatbot"
        description="General-purpose assistant for strategy, ideas, and quick answers."
        action={
          <button onClick={newConversation}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={14} /> New Chat
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-200px)] min-h-[500px]">
        {/* History sidebar */}
        <aside className="lg:col-span-1 rounded-2xl border border-white/8 bg-[#111111] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
            <MessageSquare size={13} className="text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">History</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {conversations.length === 0 ? (
              <p className="text-xs text-muted-foreground/50 text-center py-8">No conversations yet</p>
            ) : (
              conversations.map((conv) => (
                <button key={conv.id} onClick={() => setActiveConvId(conv.id)}
                  className={cn(
                    "group w-full rounded-xl px-3 py-2.5 text-left transition-colors",
                    activeConvId === conv.id ? "bg-gold/10 border border-gold/20" : "hover:bg-white/4 border border-transparent"
                  )}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs text-foreground truncate flex-1">{conv.title}</p>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 flex-shrink-0">
                      <button onClick={(e) => pinConversation(conv.id, conv.pinned, e)}
                        className={cn("p-0.5 rounded", conv.pinned ? "text-gold" : "text-muted-foreground hover:text-foreground")}>
                        <Pin size={10} />
                      </button>
                      <button onClick={(e) => deleteConversation(conv.id, e)}
                        className="p-0.5 rounded text-muted-foreground hover:text-red-400">
                        <Trash2 size={10} />
                      </button>
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground/50 mt-0.5">
                    {conv._count.messages} messages
                  </p>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Chat area */}
        <div className="lg:col-span-3 rounded-2xl border border-white/8 bg-[#111111] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
              <Bot size={12} className="text-gold" />
            </div>
            <span className="text-xs font-medium">Target AI · claude-sonnet-5</span>
          </div>
          <AiChatInterface
            type="chat"
            placeholder="Ask anything…"
            welcomeMessage="I'm your Target Agency AI assistant. Ask me about marketing strategy, copywriting, SEO, web development, or anything business-related."
            suggestions={SUGGESTIONS}
            onSave={handleSave}
            className="flex-1"
          />
        </div>
      </div>
    </>
  );
}

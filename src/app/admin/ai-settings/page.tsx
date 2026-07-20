"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Save, Bot, MessageSquare, Sparkles } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { cn } from "@/lib/utils";

const AI_GROUPS = [
  {
    id: "chatbot",
    label: "AI Chatbot",
    icon: Bot,
    fields: [
      { key: "ai_chatbot_enabled", label: "Chatbot Enabled", type: "toggle" },
      { key: "ai_chatbot_model", label: "Model", type: "select", options: ["claude-sonnet-5", "claude-haiku-4-5-20251001", "claude-opus-4-8"], placeholder: "claude-sonnet-5" },
      { key: "ai_chatbot_name", label: "Bot Name", type: "text", placeholder: "Target AI" },
      { key: "ai_system_prompt", label: "System Prompt", type: "textarea", placeholder: "You are a helpful assistant for Target Agency…" },
      { key: "ai_temperature", label: "Temperature (0–1)", type: "text", placeholder: "0.7" },
      { key: "ai_max_tokens", label: "Max Tokens", type: "text", placeholder: "1024" },
    ],
  },
  {
    id: "content",
    label: "Content Generation",
    icon: Sparkles,
    fields: [
      { key: "ai_content_enabled", label: "Content AI Enabled", type: "toggle" },
      { key: "ai_content_model", label: "Model", type: "select", options: ["claude-sonnet-5", "claude-opus-4-8"], placeholder: "claude-sonnet-5" },
      { key: "ai_content_tone", label: "Default Tone", type: "select", options: ["Professional", "Friendly", "Formal", "Creative"], placeholder: "Professional" },
      { key: "ai_content_language", label: "Primary Language", type: "select", options: ["English", "Turkish", "Arabic", "All"], placeholder: "English" },
    ],
  },
  {
    id: "api",
    label: "API Keys",
    icon: MessageSquare,
    fields: [
      { key: "anthropic_api_key", label: "Anthropic API Key", type: "password", placeholder: "sk-ant-…" },
      { key: "openai_api_key", label: "OpenAI API Key (fallback)", type: "password", placeholder: "sk-…" },
    ],
  },
];

export default function AISettingsPage() {
  const qc = useQueryClient();
  const [activeGroup, setActiveGroup] = useState("chatbot");
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const map: Record<string, string> = {};
      (data.settings as Array<{ key: string; value: unknown }>).forEach((s) => {
        map[s.key] = typeof s.value === "string" ? s.value : JSON.stringify(s.value);
      });
      setValues(map);
    }
  }, [data]);

  async function saveGroup() {
    const group = AI_GROUPS.find((g) => g.id === activeGroup);
    if (!group) return;
    setSaving(true);
    try {
      const payload = group.fields.map((f) => ({ key: f.key, value: values[f.key] ?? "" }));
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: payload }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("AI settings saved");
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  const group = AI_GROUPS.find((g) => g.id === activeGroup)!;

  return (
    <>
      <AdminPageHeader
        title="AI Settings"
        description="Configure AI chatbot, content generation, and API keys."
        action={
          <button onClick={saveGroup} disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
            <Save size={14} /> {saving ? "Saving…" : "Save Changes"}
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1">
          <nav className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
            {AI_GROUPS.map((g) => {
              const Icon = g.icon;
              return (
                <button key={g.id} onClick={() => setActiveGroup(g.id)}
                  className={cn("w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors",
                    activeGroup === g.id
                      ? "bg-gold/10 text-gold border-l-2 border-gold"
                      : "text-muted-foreground hover:bg-white/3 hover:text-foreground")}>
                  <Icon size={14} /> {g.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="lg:col-span-3 rounded-xl border border-white/8 bg-[#111111] p-6">
          <h2 className="text-base font-semibold mb-5">{group.label}</h2>
          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-10 rounded-lg bg-white/5" />)}
            </div>
          ) : (
            <div className="space-y-4">
              {group.fields.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                  {field.type === "toggle" ? (
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <div onClick={() => setValues((p) => ({ ...p, [field.key]: p[field.key] === "true" ? "false" : "true" }))}
                        className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                          values[field.key] === "true" ? "bg-gold" : "bg-white/20")}>
                        <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                          values[field.key] === "true" ? "translate-x-4" : "translate-x-0.5")} />
                      </div>
                      <span className="text-sm">{values[field.key] === "true" ? "Enabled" : "Disabled"}</span>
                    </label>
                  ) : field.type === "select" ? (
                    <select value={values[field.key] ?? ""} onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                      <option value="">Select…</option>
                      {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea rows={5} value={values[field.key] ?? ""} placeholder={field.placeholder}
                      onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                  ) : (
                    <input type={field.type === "password" ? "password" : "text"} value={values[field.key] ?? ""}
                      placeholder={field.placeholder}
                      onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                  )}
                  <p className="text-[10px] text-muted-foreground/50 font-mono">{field.key}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

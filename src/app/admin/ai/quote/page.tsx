"use client";

import { useState } from "react";
import { FileText, Loader2, Copy, Check, ChevronDown } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const PROJECT_TYPES = [
  "Website Design & Development",
  "E-Commerce Store",
  "Web Application",
  "Mobile App",
  "SEO Campaign",
  "Social Media Management",
  "Full Digital Marketing",
  "Brand Identity",
  "Content Marketing",
  "Email Marketing",
  "Custom / Other",
];

const BUDGET_RANGES = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $40,000",
  "$40,000+",
  "Not specified",
];

const TIMELINE_OPTIONS = [
  "ASAP (< 2 weeks)",
  "1 month",
  "2–3 months",
  "3–6 months",
  "Flexible",
];

const EXTRAS = [
  "Multilingual (EN/TR/AR)",
  "CMS integration",
  "E-commerce functionality",
  "AI features",
  "Analytics setup",
  "Ongoing maintenance",
  "Training & handoff",
  "Rush delivery",
];

export default function QuoteGeneratorPage() {
  const [form, setForm] = useState({
    projectType: "",
    description: "",
    budget: "Not specified",
    timeline: "Flexible",
    extras: [] as string[],
  });
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState("");
  const [copied, setCopied] = useState(false);

  function toggleExtra(extra: string) {
    setForm((p) => ({
      ...p,
      extras: p.extras.includes(extra)
        ? p.extras.filter((e) => e !== extra)
        : [...p.extras, extra],
    }));
  }

  async function generateQuote() {
    if (!form.projectType || !form.description) {
      toast.error("Project type and description are required");
      return;
    }
    setLoading(true);
    setQuote("");
    try {
      const res = await fetch("/api/ai/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setQuote(data.quote);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to generate quote");
    } finally {
      setLoading(false);
    }
  }

  function copyQuote() {
    navigator.clipboard.writeText(quote);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    toast.success("Quote copied to clipboard");
  }

  return (
    <>
      <AdminPageHeader
        title="Quote Generator"
        description="Professional project quotes with scope, timeline, and pricing tiers."
        action={
          quote ? (
            <button onClick={copyQuote}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy Quote"}
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Form */}
        <div className="rounded-2xl border border-white/8 bg-[#111111] p-6 space-y-5">
          <h2 className="text-sm font-semibold">Project Details</h2>

          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Project Type *</label>
            <div className="relative">
              <select value={form.projectType}
                onChange={(e) => setForm((p) => ({ ...p, projectType: e.target.value }))}
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#111111] px-3 py-2.5 text-sm outline-none focus:border-cyan-400/40 pr-8">
                <option value="">Select project type…</option>
                {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Project Description *</label>
            <textarea rows={4} value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Describe the project goals, features needed, target audience, and any specific requirements…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/4 px-3 py-2.5 text-sm outline-none focus:border-cyan-400/40 placeholder:text-muted-foreground/40" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Budget Range</label>
              <div className="relative">
                <select value={form.budget}
                  onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-[#111111] px-3 py-2.5 text-sm outline-none focus:border-cyan-400/40 pr-8">
                  {BUDGET_RANGES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">Timeline</label>
              <div className="relative">
                <select value={form.timeline}
                  onChange={(e) => setForm((p) => ({ ...p, timeline: e.target.value }))}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-[#111111] px-3 py-2.5 text-sm outline-none focus:border-cyan-400/40 pr-8">
                  {TIMELINE_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Additional Requirements</label>
            <div className="flex flex-wrap gap-1.5">
              {EXTRAS.map((extra) => (
                <button key={extra} onClick={() => toggleExtra(extra)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs transition-colors",
                    form.extras.includes(extra)
                      ? "bg-cyan-400/20 border border-cyan-400/30 text-cyan-400"
                      : "bg-white/5 border border-white/8 text-muted-foreground hover:text-foreground"
                  )}>
                  {extra}
                </button>
              ))}
            </div>
          </div>

          <button onClick={generateQuote} disabled={loading || !form.projectType || !form.description}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? <><Loader2 size={14} className="animate-spin" /> Generating…</> : <><FileText size={14} /> Generate Quote</>}
          </button>
        </div>

        {/* Output */}
        <div className="rounded-2xl border border-white/8 bg-[#111111] flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-white/8 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center">
              <FileText size={12} className="text-cyan-400" />
            </div>
            <span className="text-xs font-medium">Generated Quote</span>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                <Loader2 size={24} className="text-gold animate-spin" />
                <p className="text-sm text-muted-foreground">Generating your quote…</p>
              </div>
            ) : quote ? (
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">{quote}</pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-center">
                  <FileText size={20} className="text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">Fill in the project details and click Generate Quote</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type FAQ = {
  id: string;
  category: string;
  order: number;
  active: boolean;
  question: Record<string, string>;
  answer: Record<string, string>;
  createdAt: string;
};

type FormState = {
  question: Record<string, string>;
  answer: Record<string, string>;
  category: string;
  order: number;
  active: boolean;
};

const DEFAULT_FORM: FormState = {
  question: { en: "", tr: "", ar: "" },
  answer: { en: "", tr: "", ar: "" },
  category: "general",
  order: 0,
  active: true,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

const CATEGORIES = ["general", "services", "pricing", "process", "technical", "other"];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

export default function FAQPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<FAQ | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-faq"],
    queryFn: () => fetch("/api/admin/faq").then((r) => r.json()),
  });

  const faqs: FAQ[] = (data?.faqs ?? []).filter(
    (f: FAQ) => filterCategory === "all" || f.category === filterCategory
  );

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(item: FAQ) {
    setEditItem(item);
    setForm({
      question: item.question ?? { en: "", tr: "", ar: "" },
      answer: item.answer ?? { en: "", tr: "", ar: "" },
      category: item.category,
      order: item.order,
      active: item.active,
    });
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editItem ? `/api/admin/faq/${editItem.id}` : "/api/admin/faq";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Updated" : "Created");
      qc.invalidateQueries({ queryKey: ["admin-faq"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this FAQ?")) return;
    try {
      const res = await fetch(`/api/admin/faq/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-faq"] });
    } catch {
      toast.error("Failed to delete");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="FAQ"
        description="Manage frequently asked questions shown on the website."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New FAQ
          </button>
        }
      />

      {/* Category filter */}
      <div className="mb-4 flex flex-wrap gap-2">
        {["all", ...CATEGORIES].map((cat) => (
          <button key={cat} onClick={() => setFilterCategory(cat)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
              filterCategory === cat ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion list */}
      <div className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 animate-pulse">
              <div className="h-4 w-2/3 rounded bg-white/6" />
            </div>
          ))
        ) : faqs.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium">No FAQs yet</p>
            <p className="text-xs text-muted-foreground mt-1">Create your first FAQ entry.</p>
          </div>
        ) : (
          faqs.map((faq) => (
            <div key={faq.id} className="group">
              <div className="flex items-center gap-3 px-4 py-3 hover:bg-white/3 transition-colors">
                <button onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                  className="flex-1 flex items-center gap-3 text-left min-w-0">
                  <span className={cn("transition-transform", expandedId === faq.id ? "rotate-0" : "")}>
                    {expandedId === faq.id ? <ChevronUp size={14} className="text-gold shrink-0" /> : <ChevronDown size={14} className="text-muted-foreground shrink-0" />}
                  </span>
                  <span className="text-sm font-medium truncate">{localized(faq.question)}</span>
                  <span className="ml-2 shrink-0 rounded-full bg-white/6 px-2 py-0.5 text-[10px] text-muted-foreground capitalize">{faq.category}</span>
                  {!faq.active && (
                    <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-muted-foreground">Inactive</span>
                  )}
                </button>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(faq)}
                    className="rounded p-1.5 text-muted-foreground hover:bg-white/8 hover:text-foreground transition-colors">
                    <Pencil size={12} />
                  </button>
                  <button onClick={() => handleDelete(faq.id)}
                    className="rounded p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              {expandedId === faq.id && (
                <div className="px-10 pb-4 pr-4 text-sm text-muted-foreground border-t border-white/6 pt-3 bg-white/2">
                  {localized(faq.answer)}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit FAQ" : "New FAQ"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-end mb-2">
              <div className="flex rounded overflow-hidden border border-white/10">
                {LOCALES.map((l) => (
                  <button key={l.code} type="button" onClick={() => setLocale(l.code)}
                    className={cn("px-2 py-0.5 text-[10px] font-bold uppercase transition-colors",
                      locale === l.code ? "bg-gold text-black" : "text-muted-foreground hover:bg-white/5")}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Question</label>
              <input required value={form.question[locale] || ""}
                onChange={(e) => setForm((p) => ({ ...p, question: { ...p.question, [locale]: e.target.value } }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Answer</label>
              <textarea rows={5} value={form.answer[locale] || ""}
                onChange={(e) => setForm((p) => ({ ...p, answer: { ...p.answer, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Category</label>
                <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40 capitalize">
                  {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Order</label>
                <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <div onClick={() => setForm((p) => ({ ...p, active: !p.active }))}
                className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                  form.active ? "bg-gold" : "bg-white/20")}>
                <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                  form.active ? "translate-x-4" : "translate-x-0.5")} />
              </div>
              <span className="text-sm">Active</span>
            </label>

            <div className="flex gap-3 pt-4 border-t border-white/8">
              <button type="button" onClick={() => setSheetOpen(false)}
                className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors">Cancel</button>
              <button type="submit" disabled={saving}
                className="flex-1 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}

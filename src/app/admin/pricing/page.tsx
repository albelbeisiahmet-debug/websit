"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Check } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type PricingPlan = {
  id: string;
  name: Record<string, string>;
  price: string;
  period: string;
  description: Record<string, string>;
  features: string[];
  highlighted: boolean;
  cta: Record<string, string>;
  order: number;
  active: boolean;
};

type FormState = Omit<PricingPlan, "id">;

const DEFAULT_FORM: FormState = {
  name: { en: "", tr: "", ar: "" },
  price: "",
  period: "/month",
  description: { en: "", tr: "", ar: "" },
  features: [],
  highlighted: false,
  cta: { en: "Get Started", tr: "Başlayın", ar: "ابدأ الآن" },
  order: 0,
  active: true,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

export default function PricingPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<PricingPlan | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [featuresText, setFeaturesText] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-pricing"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const s = (data.settings as Array<{ key: string; value: unknown }>).find((s) => s.key === "pricing_plans");
      if (s?.value && Array.isArray(s.value)) setPlans(s.value as PricingPlan[]);
    }
  }, [data]);

  async function persist(list: PricingPlan[]) {
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings: [{ key: "pricing_plans", value: list }] }),
    });
    if (!res.ok) throw new Error(await res.text());
    qc.invalidateQueries({ queryKey: ["admin-pricing"] });
    setPlans(list);
  }

  function openCreate() {
    setEditItem(null);
    setForm({ ...DEFAULT_FORM, order: plans.length });
    setFeaturesText("");
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(p: PricingPlan) {
    setEditItem(p);
    setForm({ name: p.name, price: p.price, period: p.period, description: p.description, features: p.features, highlighted: p.highlighted, cta: p.cta, order: p.order, active: p.active });
    setFeaturesText(p.features.join("\n"));
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const updated_form = { ...form, features: featuresText.split("\n").map((f) => f.trim()).filter(Boolean) };
      let updated: PricingPlan[];
      if (editItem) {
        updated = plans.map((p) => p.id === editItem.id ? { ...updated_form, id: editItem.id } : p);
      } else {
        updated = [...plans, { ...updated_form, id: crypto.randomUUID() }];
      }
      updated.sort((a, b) => a.order - b.order);
      await persist(updated);
      toast.success(editItem ? "Updated" : "Created");
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this pricing plan?")) return;
    try {
      await persist(plans.filter((p) => p.id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Pricing"
        description="Manage pricing plans shown on the website."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New Plan
          </button>
        }
      />

      {/* Plan cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-64 rounded-xl bg-white/5" />)}
        </div>
      ) : plans.length === 0 ? (
        <div className="rounded-xl border border-white/8 bg-[#111111] py-16 text-center">
          <p className="text-sm font-medium">No pricing plans yet</p>
          <p className="text-xs text-muted-foreground mt-1">Create your first pricing plan.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div key={plan.id} className={cn("group relative rounded-xl border p-5 transition-all",
              plan.highlighted ? "border-gold/40 bg-gold/5" : "border-white/8 bg-[#111111]",
              !plan.active && "opacity-50")}>
              {plan.highlighted && (
                <span className="absolute -top-2.5 left-4 rounded-full bg-gold px-3 py-0.5 text-[10px] font-bold text-black uppercase tracking-wide">
                  Popular
                </span>
              )}
              <div className="mb-3">
                <h3 className="font-semibold text-base">{localized(plan.name)}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{localized(plan.description)}</p>
              </div>
              <div className="mb-3 flex items-end gap-1">
                <span className="text-2xl font-bold">{plan.price}</span>
                <span className="text-xs text-muted-foreground mb-1">{plan.period}</span>
              </div>
              <ul className="space-y-1.5 mb-4">
                {plan.features.slice(0, 4).map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check size={11} className="text-emerald-400 shrink-0" /> {f}
                  </li>
                ))}
                {plan.features.length > 4 && (
                  <li className="text-xs text-muted-foreground">+{plan.features.length - 4} more…</li>
                )}
              </ul>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(plan)}
                  className="flex-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/5 transition-colors">
                  <Pencil size={11} className="inline mr-1" /> Edit
                </button>
                <button onClick={() => handleDelete(plan.id)}
                  className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors">
                  <Trash2 size={11} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Plan" : "New Plan"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-end">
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
              <label className="text-xs font-medium text-muted-foreground">Plan Name</label>
              <input required value={form.name[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, name: { ...p.name, [locale]: e.target.value } }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Price</label>
                <input required value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                  placeholder="$99 or Custom"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Period</label>
                <input value={form.period} onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
                  placeholder="/month"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Description</label>
              <textarea rows={2} value={form.description[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, description: { ...p.description, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Features (one per line)</label>
              <textarea rows={6} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)}
                placeholder={"SEO Optimization\nSocial Media Management\nMonthly Reports"}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">CTA Button Text</label>
              <input value={form.cta[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, cta: { ...p.cta, [locale]: e.target.value } }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <div onClick={() => setForm((p) => ({ ...p, highlighted: !p.highlighted }))}
                  className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                    form.highlighted ? "bg-gold" : "bg-white/20")}>
                  <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                    form.highlighted ? "translate-x-4" : "translate-x-0.5")} />
                </div>
                <span className="text-sm">Highlighted</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <div onClick={() => setForm((p) => ({ ...p, active: !p.active }))}
                  className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                    form.active ? "bg-gold" : "bg-white/20")}>
                  <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                    form.active ? "translate-x-4" : "translate-x-0.5")} />
                </div>
                <span className="text-sm">Active</span>
              </label>
            </div>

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

"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Category = {
  id: string;
  name: Record<string, string>;
  slug: string;
  type: string;
  color: string;
  order: number;
};

type FormState = Omit<Category, "id">;

const DEFAULT_FORM: FormState = {
  name: { en: "", tr: "", ar: "" },
  slug: "",
  type: "blog",
  color: "#D4AF37",
  order: 0,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];
const TYPES = ["blog", "portfolio", "service", "general"];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function CategoriesPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Category | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");
  const [categories, setCategories] = useState<Category[]>([]);
  const [filterType, setFilterType] = useState("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const s = (data.settings as Array<{ key: string; value: unknown }>).find((s) => s.key === "site_categories");
      if (s?.value && Array.isArray(s.value)) setCategories(s.value as Category[]);
    }
  }, [data]);

  async function persist(list: Category[]) {
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings: [{ key: "site_categories", value: list }] }),
    });
    if (!res.ok) throw new Error(await res.text());
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
    setCategories(list);
  }

  function openCreate() {
    setEditItem(null);
    setForm({ ...DEFAULT_FORM, order: categories.length });
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(c: Category) {
    setEditItem(c);
    setForm({ name: c.name, slug: c.slug, type: c.type, color: c.color, order: c.order });
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let updated: Category[];
      if (editItem) {
        updated = categories.map((c) => c.id === editItem.id ? { ...form, id: editItem.id } : c);
      } else {
        updated = [...categories, { ...form, id: crypto.randomUUID() }];
      }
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
    if (!confirm("Delete this category?")) return;
    try {
      await persist(categories.filter((c) => c.id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed");
    }
  }

  const filtered = categories.filter((c) => filterType === "all" || c.type === filterType);

  return (
    <>
      <AdminPageHeader
        title="Categories"
        description="Manage blog, portfolio, and service categories."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New Category
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["all", ...TYPES].map((t) => (
          <button key={t} onClick={() => setFilterType(t)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
              filterType === t ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 animate-pulse">
              <div className="h-4 w-48 rounded bg-white/8" />
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium">No categories yet</p>
            <p className="text-xs text-muted-foreground mt-1">Create categories to organize your content.</p>
          </div>
        ) : (
          filtered.map((cat) => (
            <div key={cat.id} className="group flex items-center gap-4 px-4 py-3 hover:bg-white/2 transition-colors">
              <div className="h-3 w-3 rounded-full shrink-0" style={{ background: cat.color }} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{localized(cat.name)}</p>
                <p className="text-xs text-muted-foreground">{cat.slug} · {cat.type}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(cat)}
                  className="rounded p-1.5 text-muted-foreground hover:bg-white/8 hover:text-foreground transition-colors">
                  <Pencil size={13} />
                </button>
                <button onClick={() => handleDelete(cat.id)}
                  className="rounded p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Category" : "New Category"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Localized name</span>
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
              <label className="text-xs font-medium text-muted-foreground">Name</label>
              <input required value={form.name[locale] || ""}
                onChange={(e) => {
                  const updated = { ...form.name, [locale]: e.target.value };
                  setForm((p) => ({ ...p, name: updated, slug: locale === "en" ? slugify(e.target.value) : p.slug }));
                }}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Slug</label>
              <input required value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40 capitalize">
                  {TYPES.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={form.color} onChange={(e) => setForm((p) => ({ ...p, color: e.target.value }))}
                    className="h-9 w-9 rounded-lg border border-white/10 bg-transparent cursor-pointer" />
                  <input value={form.color} onChange={(e) => setForm((p) => ({ ...p, color: e.target.value }))}
                    className="flex-1 rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40" />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Order</label>
              <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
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

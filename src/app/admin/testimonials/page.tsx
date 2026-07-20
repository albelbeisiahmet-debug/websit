"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Testimonial = {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  content: Record<string, string>;
  rating: number;
  avatar: string | null;
  featured: boolean;
  order: number;
  createdAt: string;
};

type FormState = {
  name: string;
  company: string;
  role: string;
  content: Record<string, string>;
  rating: number;
  avatar: string;
  featured: boolean;
  order: number;
};

const DEFAULT_FORM: FormState = {
  name: "",
  company: "",
  role: "",
  content: { en: "", tr: "", ar: "" },
  rating: 5,
  avatar: "",
  featured: false,
  order: 0,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

export default function TestimonialsPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-testimonials"],
    queryFn: () => fetch("/api/admin/testimonials").then((r) => r.json()),
  });

  const testimonials: Testimonial[] = data?.testimonials ?? [];

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(item: Testimonial) {
    setEditItem(item);
    setForm({
      name: item.name,
      company: item.company ?? "",
      role: item.role ?? "",
      content: item.content ?? { en: "", tr: "", ar: "" },
      rating: item.rating,
      avatar: item.avatar ?? "",
      featured: item.featured,
      order: item.order,
    });
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editItem ? `/api/admin/testimonials/${editItem.id}` : "/api/admin/testimonials";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Updated" : "Created");
      qc.invalidateQueries({ queryKey: ["admin-testimonials"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-testimonials"] });
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      header: "Client",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium text-sm">{String(row.name)}</p>
          <p className="text-xs text-muted-foreground">{String(row.company ?? "")}{row.role ? ` · ${row.role}` : ""}</p>
        </div>
      ),
    },
    {
      key: "content",
      header: "Testimonial",
      cell: (row) => (
        <p className="text-xs text-muted-foreground line-clamp-2 max-w-sm">{localized(row.content)}</p>
      ),
    },
    {
      key: "rating",
      header: "Rating",
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: Number(row.rating) }).map((_, i) => (
            <Star key={i} size={12} className="fill-gold text-gold" />
          ))}
        </div>
      ),
    },
    {
      key: "featured",
      header: "Featured",
      cell: (row) => (
        <span className={cn("text-xs font-medium", row.featured ? "text-gold" : "text-muted-foreground")}>
          {row.featured ? "Yes" : "No"}
        </span>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Testimonials"
        description="Manage client testimonials and reviews."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New Testimonial
          </button>
        }
      />

      <AdminDataTable
        data={testimonials as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["name", "company"]}
        searchPlaceholder="Search testimonials…"
        loading={isLoading}
        emptyMessage="No testimonials yet"
        emptyDescription="Add client testimonials to build trust."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => openEdit(row as unknown as Testimonial)}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Pencil size={12} /> Edit
            </button>
            <button onClick={() => handleDelete(String(row.id))}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors">
              <Trash2 size={12} />
            </button>
          </div>
        )}
      />

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Testimonial" : "New Testimonial"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5 col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Client Name</label>
                <input required value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Company</label>
                <input value={form.company} onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Role</label>
                <input value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-muted-foreground">Testimonial Text</label>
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
              <textarea rows={4} value={form.content[locale] || ""}
                onChange={(e) => setForm((p) => ({ ...p, content: { ...p.content, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Rating (1–5)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setForm((p) => ({ ...p, rating: n }))}
                    className={cn("flex-1 rounded-lg py-2 text-sm font-semibold transition-colors",
                      form.rating === n ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Avatar URL</label>
              <input value={form.avatar} onChange={(e) => setForm((p) => ({ ...p, avatar: e.target.value }))}
                placeholder="https://…"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <div onClick={() => setForm((p) => ({ ...p, featured: !p.featured }))}
                  className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                    form.featured ? "bg-gold" : "bg-white/20")}>
                  <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                    form.featured ? "translate-x-4" : "translate-x-0.5")} />
                </div>
                <span className="text-sm">Featured</span>
              </label>
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-muted-foreground">Order</label>
                <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                  className="w-16 rounded-lg border border-white/10 bg-white/4 px-2 py-1 text-sm outline-none focus:border-gold/40" />
              </div>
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

"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Service = {
  id: string;
  title: Record<string, string>;
  slug: string;
  description: Record<string, string>;
  excerpt: Record<string, string> | null;
  icon: string | null;
  features: unknown;
  order: number;
  active: boolean;
  featured: boolean;
  createdAt: string;
};

type FormState = {
  title: Record<string, string>;
  slug: string;
  description: Record<string, string>;
  excerpt: Record<string, string>;
  icon: string;
  featuresEn: string;
  order: number;
  active: boolean;
  featured: boolean;
};

const DEFAULT_FORM: FormState = {
  title: { en: "", tr: "", ar: "" },
  slug: "",
  description: { en: "", tr: "", ar: "" },
  excerpt: { en: "", tr: "", ar: "" },
  icon: "",
  featuresEn: "",
  order: 0,
  active: true,
  featured: false,
};

const LOCALES = [
  { code: "en", label: "EN" },
  { code: "tr", label: "TR" },
  { code: "ar", label: "AR" },
];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function LocalizedField({
  label,
  field,
  form,
  setForm,
  type = "input",
}: {
  label: string;
  field: "title" | "description" | "excerpt";
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  type?: "input" | "textarea";
}) {
  const [locale, setLocale] = useState("en");
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-muted-foreground">{label}</label>
        <div className="flex rounded overflow-hidden border border-white/10">
          {LOCALES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLocale(l.code)}
              className={cn(
                "px-2 py-0.5 text-[10px] font-bold uppercase transition-colors",
                locale === l.code
                  ? "bg-gold text-black"
                  : "text-muted-foreground hover:bg-white/5"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      {type === "input" ? (
        <input
          value={form[field][locale] || ""}
          onChange={(e) => {
            const updated = { ...form[field], [locale]: e.target.value };
            setForm((prev) => {
              const next = { ...prev, [field]: updated };
              if (field === "title" && locale === "en") {
                next.slug = slugify(e.target.value);
              }
              return next;
            });
          }}
          className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-colors"
        />
      ) : (
        <textarea
          rows={3}
          value={form[field][locale] || ""}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              [field]: { ...prev[field], [locale]: e.target.value },
            }))
          }
          className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm text-foreground outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-colors"
        />
      )}
    </div>
  );
}

export default function ServicesPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Service | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => fetch("/api/admin/services").then((r) => r.json()),
  });

  const services: Service[] = data?.services ?? [];

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setSheetOpen(true);
  }

  function openEdit(item: Service) {
    setEditItem(item);
    setForm({
      title: item.title ?? { en: "", tr: "", ar: "" },
      slug: item.slug,
      description: item.description ?? { en: "", tr: "", ar: "" },
      excerpt: item.excerpt ?? { en: "", tr: "", ar: "" },
      icon: item.icon ?? "",
      featuresEn: Array.isArray(item.features) ? (item.features as string[]).join(", ") : "",
      order: item.order,
      active: item.active,
      featured: item.featured,
    });
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const body = {
        title: form.title,
        slug: form.slug,
        description: form.description,
        excerpt: form.excerpt,
        icon: form.icon || null,
        features: form.featuresEn.split(",").map((f) => f.trim()).filter(Boolean),
        active: form.active,
        featured: form.featured,
        order: form.order,
      };
      const url = editItem
        ? `/api/admin/services/${editItem.id}`
        : "/api/admin/services";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Service updated" : "Service created");
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this service? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Service deleted");
      qc.invalidateQueries({ queryKey: ["admin-services"] });
    } catch {
      toast.error("Failed to delete service");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "order",
      header: "#",
      sortable: true,
      className: "w-12 text-muted-foreground",
    },
    {
      key: "title",
      header: "Title",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium">{localized(row.title)}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{String(row.slug)}</p>
        </div>
      ),
    },
    {
      key: "icon",
      header: "Icon",
      cell: (row) => (
        <span className="text-xs text-muted-foreground">
          {String(row.icon || "—")}
        </span>
      ),
    },
    {
      key: "active",
      header: "Status",
      cell: (row) => (
        <span
          className={cn(
            "inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
            row.active
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              : "border-white/8 bg-white/5 text-muted-foreground"
          )}
        >
          {row.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "Created",
      sortable: true,
      cell: (row) => (
        <span className="text-xs text-muted-foreground">
          {row.createdAt ? format(new Date(String(row.createdAt)), "MMM d, yyyy") : "—"}
        </span>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Services"
        description="Manage your service offerings shown on the website."
        action={
          <button
            onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors"
          >
            <Plus size={15} />
            New Service
          </button>
        }
      />

      <AdminDataTable
        data={services as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["slug"]}
        searchPlaceholder="Search services…"
        loading={isLoading}
        emptyMessage="No services yet"
        emptyDescription="Create your first service to display it on the website."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => openEdit(row as unknown as Service)}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors"
            >
              <Pencil size={12} />
              Edit
            </button>
            <button
              onClick={() => handleDelete(String(row.id))}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors"
            >
              <Trash2 size={12} />
              Delete
            </button>
          </div>
        )}
      />

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-lg overflow-y-auto bg-[#111111] border-l border-white/8"
        >
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">
              {editItem ? "Edit Service" : "New Service"}
            </SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-5">
            <LocalizedField label="Title" field="title" form={form} setForm={setForm} />

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Slug</label>
              <input
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                required
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40"
              />
            </div>

            <LocalizedField
              label="Description"
              field="description"
              form={form}
              setForm={setForm}
              type="textarea"
            />
            <LocalizedField
              label="Excerpt"
              field="excerpt"
              form={form}
              setForm={setForm}
              type="textarea"
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Icon Name</label>
                <input
                  value={form.icon}
                  onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                  placeholder="e.g. Globe"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Display Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Features / EN (comma-separated)
              </label>
              <textarea
                rows={3}
                value={form.featuresEn}
                onChange={(e) => setForm((p) => ({ ...p, featuresEn: e.target.value }))}
                placeholder="Feature 1, Feature 2, Feature 3"
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40"
              />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <div
                onClick={() => setForm((p) => ({ ...p, active: !p.active }))}
                className={cn(
                  "relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                  form.active ? "bg-gold" : "bg-white/20"
                )}
              >
                <div
                  className={cn(
                    "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                    form.active ? "translate-x-4" : "translate-x-0.5"
                  )}
                />
              </div>
              <span className="text-sm">Active</span>
            </label>

            <div className="flex gap-3 pt-4 border-t border-white/8">
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors"
              >
                {saving ? "Saving…" : "Save Service"}
              </button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}

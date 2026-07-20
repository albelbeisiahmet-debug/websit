"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Project = {
  id: string;
  slug: string;
  status: "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "FEATURED";
  featured: boolean;
  order: number;
  title: Record<string, string>;
  description: Record<string, string>;
  excerpt: Record<string, string> | null;
  coverImage: string | null;
  images: string[];
  tags: string[];
  url: string | null;
  client: string | null;
  year: number | null;
  serviceId: string | null;
  createdAt: string;
};

type FormState = {
  title: Record<string, string>;
  slug: string;
  description: Record<string, string>;
  excerpt: Record<string, string>;
  status: string;
  featured: boolean;
  order: number;
  coverImage: string;
  tags: string;
  url: string;
  client: string;
  year: string;
};

const DEFAULT_FORM: FormState = {
  title: { en: "", tr: "", ar: "" },
  slug: "",
  description: { en: "", tr: "", ar: "" },
  excerpt: { en: "", tr: "", ar: "" },
  status: "DRAFT",
  featured: false,
  order: 0,
  coverImage: "",
  tags: "",
  url: "",
  client: "",
  year: String(new Date().getFullYear()),
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];
const STATUSES = ["DRAFT", "IN_PROGRESS", "COMPLETED", "FEATURED"];

const STATUS_COLORS: Record<string, string> = {
  DRAFT: "text-muted-foreground border-white/10 bg-white/5",
  IN_PROGRESS: "text-blue-400 border-blue-500/20 bg-blue-500/10",
  COMPLETED: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
  FEATURED: "text-gold border-gold/20 bg-gold/10",
};

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function PortfolioPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Project | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-portfolio"],
    queryFn: () => fetch("/api/admin/portfolio").then((r) => r.json()),
  });

  const allProjects: Project[] = data?.projects ?? [];
  const projects = allProjects.filter((p) => filterStatus === "all" || p.status === filterStatus);

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(item: Project) {
    setEditItem(item);
    setForm({
      title: item.title ?? { en: "", tr: "", ar: "" },
      slug: item.slug,
      description: item.description ?? { en: "", tr: "", ar: "" },
      excerpt: item.excerpt ?? { en: "", tr: "", ar: "" },
      status: item.status,
      featured: item.featured,
      order: item.order,
      coverImage: item.coverImage ?? "",
      tags: item.tags.join(", "),
      url: item.url ?? "",
      client: item.client ?? "",
      year: String(item.year ?? new Date().getFullYear()),
    });
    setLocale("en");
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
        status: form.status,
        featured: form.featured,
        order: form.order,
        coverImage: form.coverImage || null,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        url: form.url || null,
        client: form.client || null,
        year: form.year ? Number(form.year) : null,
      };
      const url = editItem ? `/api/admin/portfolio/${editItem.id}` : "/api/admin/portfolio";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Updated" : "Created");
      qc.invalidateQueries({ queryKey: ["admin-portfolio"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-portfolio"] });
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "title",
      header: "Project",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium text-sm">{localized(row.title)}</p>
          <p className="text-xs text-muted-foreground">{String(row.slug)}</p>
        </div>
      ),
    },
    {
      key: "client",
      header: "Client",
      cell: (row) => <span className="text-sm text-muted-foreground">{String(row.client ?? "—")}</span>,
    },
    {
      key: "year",
      header: "Year",
      sortable: true,
      cell: (row) => <span className="text-sm text-muted-foreground">{String(row.year ?? "—")}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      cell: (row) => (
        <span className={cn("inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
          STATUS_COLORS[String(row.status)] ?? STATUS_COLORS.DRAFT)}>
          {String(row.status).replace("_", " ")}
        </span>
      ),
    },
    {
      key: "url",
      header: "Link",
      cell: (row) => row.url ? (
        <a href={String(row.url)} target="_blank" rel="noreferrer"
          className="flex items-center gap-1 text-xs text-gold hover:underline" onClick={(e) => e.stopPropagation()}>
          <ExternalLink size={11} /> Visit
        </a>
      ) : <span className="text-xs text-muted-foreground">—</span>,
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
        title="Portfolio"
        description="Manage your project portfolio and case studies."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New Project
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["all", ...STATUSES].map((s) => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium transition-colors",
              filterStatus === s ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
            {s === "all" ? "All" : s.replace("_", " ")}
          </button>
        ))}
      </div>

      <AdminDataTable
        data={projects as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["slug", "client"]}
        searchPlaceholder="Search projects…"
        loading={isLoading}
        emptyMessage="No projects yet"
        emptyDescription="Add your first portfolio project."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => openEdit(row as unknown as Project)}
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
        <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Project" : "New Project"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Localized fields</span>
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
              <label className="text-xs font-medium text-muted-foreground">Title</label>
              <input required value={form.title[locale] || ""}
                onChange={(e) => {
                  const updated = { ...form.title, [locale]: e.target.value };
                  setForm((p) => ({ ...p, title: updated, slug: locale === "en" ? slugify(e.target.value) : p.slug }));
                }}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Slug</label>
              <input required value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Description</label>
              <textarea rows={3} value={form.description[locale] || ""}
                onChange={(e) => setForm((p) => ({ ...p, description: { ...p.description, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Excerpt</label>
              <textarea rows={2} value={form.excerpt[locale] || ""}
                onChange={(e) => setForm((p) => ({ ...p, excerpt: { ...p.excerpt, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Status</label>
                <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                  {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Year</label>
                <input type="number" value={form.year} onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                  min="2000" max="2099"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Client Name</label>
                <input value={form.client} onChange={(e) => setForm((p) => ({ ...p, client: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Order</label>
                <input type="number" value={form.order} onChange={(e) => setForm((p) => ({ ...p, order: Number(e.target.value) }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Cover Image URL</label>
              <input value={form.coverImage} onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))}
                placeholder="https://…"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Live URL</label>
              <input value={form.url} onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
                placeholder="https://…"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Tags (comma-separated)</label>
              <input value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                placeholder="React, Next.js, Tailwind"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <div onClick={() => setForm((p) => ({ ...p, featured: !p.featured }))}
                className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                  form.featured ? "bg-gold" : "bg-white/20")}>
                <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                  form.featured ? "translate-x-4" : "translate-x-0.5")} />
              </div>
              <span className="text-sm">Featured</span>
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

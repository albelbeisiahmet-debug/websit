"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Project = { id: string; slug: string; title: Record<string, string> };
type CaseStudy = {
  id: string;
  projectId: string;
  project: Project;
  title: Record<string, string>;
  challenge: Record<string, string>;
  solution: Record<string, string>;
  results: Record<string, string>;
  metrics: Array<{ label: Record<string, string>; value: string }> | null;
  images: string[];
  createdAt: string;
};

type FormState = {
  projectId: string;
  title: Record<string, string>;
  challenge: Record<string, string>;
  solution: Record<string, string>;
  results: Record<string, string>;
  metricsRaw: string;
};

const DEFAULT_FORM: FormState = {
  projectId: "",
  title: { en: "", tr: "", ar: "" },
  challenge: { en: "", tr: "", ar: "" },
  solution: { en: "", tr: "", ar: "" },
  results: { en: "", tr: "", ar: "" },
  metricsRaw: "",
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

export default function CaseStudiesPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<CaseStudy | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-case-studies"],
    queryFn: () => fetch("/api/admin/case-studies").then((r) => r.json()),
  });

  const { data: projectsData } = useQuery({
    queryKey: ["admin-portfolio-all"],
    queryFn: () => fetch("/api/admin/portfolio").then((r) => r.json()),
  });

  const caseStudies: CaseStudy[] = data?.caseStudies ?? [];
  const projects: Project[] = projectsData?.projects ?? [];
  // Only show projects that don't yet have a case study (unless editing)
  const usedProjectIds = new Set(caseStudies.map((cs) => cs.projectId));
  const availableProjects = projects.filter((p) => !usedProjectIds.has(p.id) || p.id === editItem?.projectId);

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(item: CaseStudy) {
    setEditItem(item);
    setForm({
      projectId: item.projectId,
      title: item.title ?? { en: "", tr: "", ar: "" },
      challenge: item.challenge ?? { en: "", tr: "", ar: "" },
      solution: item.solution ?? { en: "", tr: "", ar: "" },
      results: item.results ?? { en: "", tr: "", ar: "" },
      metricsRaw: item.metrics ? JSON.stringify(item.metrics, null, 2) : "",
    });
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let metrics = undefined;
      if (form.metricsRaw.trim()) {
        try { metrics = JSON.parse(form.metricsRaw); } catch { throw new Error("Invalid JSON in metrics"); }
      }
      const body = {
        projectId: form.projectId,
        title: form.title,
        challenge: form.challenge,
        solution: form.solution,
        results: form.results,
        metrics,
      };
      const url = editItem ? `/api/admin/case-studies/${editItem.id}` : "/api/admin/case-studies";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Updated" : "Created");
      qc.invalidateQueries({ queryKey: ["admin-case-studies"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this case study?")) return;
    try {
      const res = await fetch(`/api/admin/case-studies/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-case-studies"] });
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "title",
      header: "Case Study",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium text-sm">{localized(row.title)}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Project: {localized((row.project as Project | undefined)?.title ?? {})}
          </p>
        </div>
      ),
    },
    {
      key: "challenge",
      header: "Challenge",
      cell: (row) => (
        <p className="text-xs text-muted-foreground line-clamp-2 max-w-xs">{localized(row.challenge)}</p>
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
        title="Case Studies"
        description="Deep-dive project stories linked to portfolio items."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New Case Study
          </button>
        }
      />

      <AdminDataTable
        data={caseStudies as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["projectId"]}
        searchPlaceholder="Search case studies…"
        loading={isLoading}
        emptyMessage="No case studies yet"
        emptyDescription="Link a case study to a portfolio project."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => openEdit(row as unknown as CaseStudy)}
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
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Case Study" : "New Case Study"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Project selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Linked Project</label>
              <select required value={form.projectId} onChange={(e) => setForm((p) => ({ ...p, projectId: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40"
                disabled={!!editItem}>
                <option value="">Select a project…</option>
                {availableProjects.map((p) => (
                  <option key={p.id} value={p.id}>{localized(p.title)} ({p.slug})</option>
                ))}
              </select>
            </div>

            {/* Locale switcher */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Localized content</span>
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

            {(["title", "challenge", "solution", "results"] as const).map((field) => (
              <div key={field} className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground capitalize">{field}</label>
                {field === "title" ? (
                  <input value={form[field][locale] || ""}
                    onChange={(e) => setForm((p) => ({ ...p, [field]: { ...p[field], [locale]: e.target.value } }))}
                    className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                ) : (
                  <textarea rows={3} value={form[field][locale] || ""}
                    onChange={(e) => setForm((p) => ({ ...p, [field]: { ...p[field], [locale]: e.target.value } }))}
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                )}
              </div>
            ))}

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Metrics (JSON array, optional)</label>
              <textarea rows={4} value={form.metricsRaw}
                onChange={(e) => setForm((p) => ({ ...p, metricsRaw: e.target.value }))}
                placeholder={'[{"label":{"en":"Conversion"},"value":"3x"}]'}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 font-mono text-xs outline-none focus:border-gold/40" />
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

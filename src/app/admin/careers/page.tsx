"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, MapPin, Clock } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Career = {
  id: string;
  title: Record<string, string>;
  department: string;
  location: Record<string, string>;
  type: string;
  description: Record<string, string>;
  requirements: string[];
  active: boolean;
  order: number;
};

type FormState = Omit<Career, "id">;

const DEFAULT_FORM: FormState = {
  title: { en: "", tr: "", ar: "" },
  department: "",
  location: { en: "Istanbul, Turkey", tr: "İstanbul, Türkiye", ar: "إسطنبول، تركيا" },
  type: "Full-time",
  description: { en: "", tr: "", ar: "" },
  requirements: [],
  active: true,
  order: 0,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];
const JOB_TYPES = ["Full-time", "Part-time", "Freelance", "Contract", "Internship"];
const DEPARTMENTS = ["Marketing", "Design", "Development", "Sales", "Operations", "Management"];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

export default function CareersPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Career | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");
  const [careers, setCareers] = useState<Career[]>([]);
  const [requirementsText, setRequirementsText] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-careers"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const s = (data.settings as Array<{ key: string; value: unknown }>).find((s) => s.key === "career_listings");
      if (s?.value && Array.isArray(s.value)) setCareers(s.value as Career[]);
    }
  }, [data]);

  async function persist(list: Career[]) {
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings: [{ key: "career_listings", value: list }] }),
    });
    if (!res.ok) throw new Error(await res.text());
    qc.invalidateQueries({ queryKey: ["admin-careers"] });
    setCareers(list);
  }

  function openCreate() {
    setEditItem(null);
    setForm({ ...DEFAULT_FORM, order: careers.length });
    setRequirementsText("");
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(c: Career) {
    setEditItem(c);
    setForm({ title: c.title, department: c.department, location: c.location, type: c.type, description: c.description, requirements: c.requirements, active: c.active, order: c.order });
    setRequirementsText(c.requirements.join("\n"));
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const updated_form = { ...form, requirements: requirementsText.split("\n").map((r) => r.trim()).filter(Boolean) };
      let updated: Career[];
      if (editItem) {
        updated = careers.map((c) => c.id === editItem.id ? { ...updated_form, id: editItem.id } : c);
      } else {
        updated = [...careers, { ...updated_form, id: crypto.randomUUID() }];
      }
      await persist(updated);
      toast.success(editItem ? "Updated" : "Posted");
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this job listing?")) return;
    try {
      await persist(careers.filter((c) => c.id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed");
    }
  }

  async function toggleActive(id: string) {
    try {
      await persist(careers.map((c) => c.id === id ? { ...c, active: !c.active } : c));
      toast.success("Updated");
    } catch {
      toast.error("Failed");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Careers"
        description="Manage open job positions shown on the website."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> Post Job
          </button>
        }
      />

      <div className="space-y-3">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-[#111111] p-5 animate-pulse">
              <div className="h-4 w-48 rounded bg-white/8 mb-2" />
              <div className="h-3 w-32 rounded bg-white/5" />
            </div>
          ))
        ) : careers.length === 0 ? (
          <div className="rounded-xl border border-white/8 bg-[#111111] py-16 text-center">
            <p className="text-sm font-medium">No job listings yet</p>
            <p className="text-xs text-muted-foreground mt-1">Post your first career opportunity.</p>
          </div>
        ) : (
          careers.map((c) => (
            <div key={c.id} className={cn("group rounded-xl border bg-[#111111] p-5 transition-all",
              c.active ? "border-white/8" : "border-white/5 opacity-60")}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{localized(c.title)}</h3>
                    {!c.active && (
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-muted-foreground">Inactive</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="rounded-full bg-white/5 px-2.5 py-0.5">{c.department}</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={10} /> {localized(c.location)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} /> {c.type}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => toggleActive(c.id)}
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/5 transition-colors">
                    {c.active ? "Unpublish" : "Publish"}
                  </button>
                  <button onClick={() => openEdit(c)}
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/5 transition-colors">
                    <Pencil size={12} className="inline mr-1" /> Edit
                  </button>
                  <button onClick={() => handleDelete(c.id)}
                    className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              {c.description.en && (
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{c.description.en}</p>
              )}
            </div>
          ))
        )}
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Job" : "Post Job"}</SheetTitle>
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
              <label className="text-xs font-medium text-muted-foreground">Job Title</label>
              <input required value={form.title[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, title: { ...p.title, [locale]: e.target.value } }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Department</label>
                <input list="departments" value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                <datalist id="departments">
                  {DEPARTMENTS.map((d) => <option key={d} value={d} />)}
                </datalist>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Job Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                  {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Location</label>
              <input value={form.location[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, location: { ...p.location, [locale]: e.target.value } }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Description</label>
              <textarea rows={4} value={form.description[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, description: { ...p.description, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Requirements (one per line)</label>
              <textarea rows={5} value={requirementsText} onChange={(e) => setRequirementsText(e.target.value)}
                placeholder={"3+ years experience\nProficient in English"}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <div onClick={() => setForm((p) => ({ ...p, active: !p.active }))}
                className={cn("relative h-5 w-9 rounded-full transition-colors cursor-pointer",
                  form.active ? "bg-gold" : "bg-white/20")}>
                <div className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
                  form.active ? "translate-x-4" : "translate-x-0.5")} />
              </div>
              <span className="text-sm">Published</span>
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

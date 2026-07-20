"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, GripVertical } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type TeamMember = {
  id: string;
  name: string;
  role: Record<string, string>;
  bio: Record<string, string>;
  image: string;
  linkedin: string;
  twitter: string;
  order: number;
};

type FormState = Omit<TeamMember, "id">;

const DEFAULT_FORM: FormState = {
  name: "",
  role: { en: "", tr: "", ar: "" },
  bio: { en: "", tr: "", ar: "" },
  image: "",
  linkedin: "",
  twitter: "",
  order: 0,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

export default function TeamPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<TeamMember | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [locale, setLocale] = useState("en");
  const [members, setMembers] = useState<TeamMember[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-team"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const s = (data.settings as Array<{ key: string; value: unknown }>).find((s) => s.key === "team_members");
      if (s?.value && Array.isArray(s.value)) setMembers(s.value as TeamMember[]);
    }
  }, [data]);

  async function persistMembers(list: TeamMember[]) {
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings: [{ key: "team_members", value: list }] }),
    });
    if (!res.ok) throw new Error(await res.text());
    qc.invalidateQueries({ queryKey: ["admin-team"] });
    setMembers(list);
  }

  function openCreate() {
    setEditItem(null);
    setForm({ ...DEFAULT_FORM, order: members.length });
    setLocale("en");
    setSheetOpen(true);
  }

  function openEdit(m: TeamMember) {
    setEditItem(m);
    setForm({ name: m.name, role: m.role, bio: m.bio, image: m.image, linkedin: m.linkedin, twitter: m.twitter, order: m.order });
    setLocale("en");
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let updated: TeamMember[];
      if (editItem) {
        updated = members.map((m) => m.id === editItem.id ? { ...form, id: editItem.id } : m);
      } else {
        updated = [...members, { ...form, id: crypto.randomUUID() }];
      }
      updated.sort((a, b) => a.order - b.order);
      await persistMembers(updated);
      toast.success(editItem ? "Updated" : "Added");
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this team member?")) return;
    try {
      await persistMembers(members.filter((m) => m.id !== id));
      toast.success("Removed");
    } catch {
      toast.error("Failed");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Team"
        description="Manage team members shown on the About page."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> Add Member
          </button>
        }
      />

      <div className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-4 flex items-center gap-4 animate-pulse">
              <div className="h-10 w-10 rounded-full bg-white/8" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-32 rounded bg-white/8" />
                <div className="h-2.5 w-20 rounded bg-white/5" />
              </div>
            </div>
          ))
        ) : members.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium">No team members yet</p>
            <p className="text-xs text-muted-foreground mt-1">Add your first team member.</p>
          </div>
        ) : (
          members.map((m) => (
            <div key={m.id} className="group flex items-center gap-4 px-4 py-3 hover:bg-white/2 transition-colors">
              <GripVertical size={14} className="text-white/20 shrink-0" />
              {m.image ? (
                <img src={m.image} alt={m.name} className="h-10 w-10 rounded-full object-cover bg-white/8" />
              ) : (
                <div className="h-10 w-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm shrink-0">
                  {m.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{m.name}</p>
                <p className="text-xs text-muted-foreground truncate">{localized(m.role)}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(m)}
                  className="rounded p-1.5 text-muted-foreground hover:bg-white/8 hover:text-foreground transition-colors">
                  <Pencil size={13} />
                </button>
                <button onClick={() => handleDelete(m.id)}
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
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Member" : "Add Member"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Full Name</label>
              <input required value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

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
              <label className="text-xs font-medium text-muted-foreground">Job Title / Role</label>
              <input value={form.role[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, role: { ...p.role, [locale]: e.target.value } }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Bio</label>
              <textarea rows={3} value={form.bio[locale] || ""} onChange={(e) => setForm((p) => ({ ...p, bio: { ...p.bio, [locale]: e.target.value } }))}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Photo URL</label>
              <input value={form.image} onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                placeholder="https://…"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">LinkedIn URL</label>
                <input value={form.linkedin} onChange={(e) => setForm((p) => ({ ...p, linkedin: e.target.value }))}
                  placeholder="https://…"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Twitter / X</label>
                <input value={form.twitter} onChange={(e) => setForm((p) => ({ ...p, twitter: e.target.value }))}
                  placeholder="@handle"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Display Order</label>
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

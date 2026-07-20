"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Save, Globe, Plus, Trash2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { cn } from "@/lib/utils";

type Language = {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl: boolean;
  active: boolean;
  default: boolean;
};

const DEFAULT_LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", rtl: false, active: true, default: true },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷", rtl: false, active: true, default: false },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦", rtl: true, active: true, default: false },
];

export default function LanguagesPage() {
  const qc = useQueryClient();
  const [languages, setLanguages] = useState<Language[]>(DEFAULT_LANGUAGES);
  const [saving, setSaving] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newLang, setNewLang] = useState({ code: "", name: "", nativeName: "", flag: "", rtl: false });

  const { data, isLoading } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const s = (data.settings as Array<{ key: string; value: unknown }>).find((s) => s.key === "site_languages");
      if (s?.value && Array.isArray(s.value)) setLanguages(s.value as Language[]);
    }
  }, [data]);

  async function save(list: Language[]) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: [{ key: "site_languages", value: list }] }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Languages saved");
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
      setLanguages(list);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  function setDefault(code: string) {
    save(languages.map((l) => ({ ...l, default: l.code === code })));
  }

  function toggleActive(code: string) {
    const lang = languages.find((l) => l.code === code);
    if (lang?.default) return toast.error("Cannot deactivate the default language");
    save(languages.map((l) => l.code === code ? { ...l, active: !l.active } : l));
  }

  function removeLang(code: string) {
    if (!confirm(`Remove ${code}?`)) return;
    save(languages.filter((l) => l.code !== code));
  }

  function addLanguage() {
    if (!newLang.code || !newLang.name) return toast.error("Code and name required");
    if (languages.some((l) => l.code === newLang.code)) return toast.error("Language already exists");
    const list = [...languages, { ...newLang, active: true, default: false }];
    save(list);
    setNewLang({ code: "", name: "", nativeName: "", flag: "", rtl: false });
    setShowAdd(false);
  }

  return (
    <>
      <AdminPageHeader
        title="Languages"
        description="Configure the languages supported by your website."
        action={
          <div className="flex items-center gap-2">
            <button onClick={() => setShowAdd(!showAdd)}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors">
              <Plus size={14} /> Add Language
            </button>
          </div>
        }
      />

      {showAdd && (
        <div className="mb-4 rounded-xl border border-white/8 bg-[#111111] p-4 space-y-3">
          <h3 className="text-sm font-medium">Add Language</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <input value={newLang.code} onChange={(e) => setNewLang((p) => ({ ...p, code: e.target.value }))}
              placeholder="Code (e.g. fr)"
              className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            <input value={newLang.name} onChange={(e) => setNewLang((p) => ({ ...p, name: e.target.value }))}
              placeholder="Name (English)"
              className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            <input value={newLang.nativeName} onChange={(e) => setNewLang((p) => ({ ...p, nativeName: e.target.value }))}
              placeholder="Native name"
              className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            <input value={newLang.flag} onChange={(e) => setNewLang((p) => ({ ...p, flag: e.target.value }))}
              placeholder="Flag emoji 🇫🇷"
              className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="checkbox" checked={newLang.rtl} onChange={(e) => setNewLang((p) => ({ ...p, rtl: e.target.checked }))}
              className="rounded border-white/20" />
            Right-to-left (RTL)
          </label>
          <div className="flex gap-2">
            <button onClick={addLanguage} className="rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-black hover:bg-gold-light transition-colors">Add</button>
            <button onClick={() => setShowAdd(false)} className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium hover:bg-white/5 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="p-4 animate-pulse flex gap-4">
              <div className="h-8 w-8 rounded bg-white/8" />
              <div className="flex-1 h-4 rounded bg-white/5 mt-2" />
            </div>
          ))
        ) : languages.map((lang) => (
          <div key={lang.code} className="group flex items-center gap-4 px-4 py-3.5">
            <span className="text-2xl shrink-0">{lang.flag}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm">{lang.name}</p>
                <span className="text-xs text-muted-foreground font-mono">{lang.code}</span>
                {lang.rtl && <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-muted-foreground">RTL</span>}
                {lang.default && <span className="rounded-full bg-gold/10 border border-gold/20 px-2 py-0.5 text-[10px] text-gold font-semibold">Default</span>}
                {!lang.active && <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-muted-foreground">Inactive</span>}
              </div>
              <p className="text-xs text-muted-foreground">{lang.nativeName}</p>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {!lang.default && (
                <button onClick={() => setDefault(lang.code)}
                  className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/5 transition-colors">
                  Set Default
                </button>
              )}
              <button onClick={() => toggleActive(lang.code)}
                className={cn("rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  lang.active ? "border-white/10 hover:bg-white/5" : "border-gold/20 bg-gold/10 text-gold hover:bg-gold/20")}>
                {lang.active ? "Deactivate" : "Activate"}
              </button>
              {!lang.default && (
                <button onClick={() => removeLang(lang.code)}
                  className="rounded-lg border border-red-500/20 px-2.5 py-1.5 text-xs text-red-400 hover:bg-red-500/10 transition-colors">
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

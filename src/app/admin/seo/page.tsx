"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Save, Search, Share2, Code } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { cn } from "@/lib/utils";

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

const SEO_GROUPS = [
  {
    id: "meta",
    label: "Meta Tags",
    icon: Search,
    localizedFields: [
      { key: "seo_title", label: "Page Title", hint: "60 chars max" },
      { key: "seo_description", label: "Meta Description", hint: "160 chars max", textarea: true },
      { key: "seo_keywords", label: "Keywords", hint: "comma-separated" },
    ],
    fields: [
      { key: "seo_canonical", label: "Canonical URL", placeholder: "https://targetagency.com.tr" },
      { key: "seo_robots", label: "Robots", placeholder: "index, follow" },
    ],
  },
  {
    id: "og",
    label: "Open Graph",
    icon: Share2,
    localizedFields: [
      { key: "og_title", label: "OG Title", hint: "Social share title" },
      { key: "og_description", label: "OG Description", hint: "Social share description", textarea: true },
    ],
    fields: [
      { key: "og_image", label: "OG Image URL", placeholder: "https://…/og-image.jpg" },
      { key: "og_type", label: "OG Type", placeholder: "website" },
    ],
  },
  {
    id: "technical",
    label: "Technical",
    icon: Code,
    localizedFields: [],
    fields: [
      { key: "google_analytics", label: "Google Analytics ID", placeholder: "G-XXXXXXXXXX" },
      { key: "google_tag_manager", label: "Google Tag Manager ID", placeholder: "GTM-XXXXXXX" },
      { key: "facebook_pixel", label: "Facebook Pixel ID", placeholder: "0000000000000" },
      { key: "google_site_verification", label: "Google Verification", placeholder: "verification token" },
      { key: "schema_org_type", label: "Schema.org Type", placeholder: "LocalBusiness" },
    ],
  },
];

export default function SEOPage() {
  const qc = useQueryClient();
  const [activeGroup, setActiveGroup] = useState("meta");
  const [values, setValues] = useState<Record<string, string>>({});
  const [locale, setLocale] = useState("en");
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const map: Record<string, string> = {};
      (data.settings as Array<{ key: string; value: unknown }>).forEach((s) => {
        if (typeof s.value === "object" && s.value !== null) {
          // localized field
          const obj = s.value as Record<string, string>;
          Object.entries(obj).forEach(([lang, val]) => {
            map[`${s.key}__${lang}`] = val;
          });
        } else {
          map[s.key] = String(s.value ?? "");
        }
      });
      setValues(map);
    }
  }, [data]);

  async function saveGroup() {
    const group = SEO_GROUPS.find((g) => g.id === activeGroup);
    if (!group) return;
    setSaving(true);
    try {
      const payload: Array<{ key: string; value: unknown }> = [];
      group.localizedFields.forEach((f) => {
        const locValue: Record<string, string> = {};
        LOCALES.forEach((l) => { locValue[l.code] = values[`${f.key}__${l.code}`] ?? ""; });
        payload.push({ key: f.key, value: locValue });
      });
      group.fields.forEach((f) => {
        payload.push({ key: f.key, value: values[f.key] ?? "" });
      });
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: payload }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("SEO settings saved");
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  const group = SEO_GROUPS.find((g) => g.id === activeGroup)!;

  return (
    <>
      <AdminPageHeader
        title="SEO Manager"
        description="Configure meta tags, Open Graph, and tracking codes."
        action={
          <button onClick={saveGroup} disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
            <Save size={14} /> {saving ? "Saving…" : "Save Changes"}
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1">
          <nav className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
            {SEO_GROUPS.map((g) => {
              const Icon = g.icon;
              return (
                <button key={g.id} onClick={() => setActiveGroup(g.id)}
                  className={cn("w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors",
                    activeGroup === g.id
                      ? "bg-gold/10 text-gold border-l-2 border-gold"
                      : "text-muted-foreground hover:bg-white/3 hover:text-foreground")}>
                  <Icon size={14} /> {g.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="lg:col-span-3 rounded-xl border border-white/8 bg-[#111111] p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold">{group.label}</h2>
            {group.localizedFields.length > 0 && (
              <div className="flex rounded overflow-hidden border border-white/10">
                {LOCALES.map((l) => (
                  <button key={l.code} type="button" onClick={() => setLocale(l.code)}
                    className={cn("px-2 py-0.5 text-[10px] font-bold uppercase transition-colors",
                      locale === l.code ? "bg-gold text-black" : "text-muted-foreground hover:bg-white/5")}>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-10 rounded-lg bg-white/5" />)}
            </div>
          ) : (
            <div className="space-y-4">
              {group.localizedFields.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                    {field.hint && <span className="text-[10px] text-muted-foreground/60">{field.hint}</span>}
                  </div>
                  {field.textarea ? (
                    <textarea rows={3} value={values[`${field.key}__${locale}`] ?? ""}
                      onChange={(e) => setValues((p) => ({ ...p, [`${field.key}__${locale}`]: e.target.value }))}
                      className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                  ) : (
                    <input value={values[`${field.key}__${locale}`] ?? ""}
                      onChange={(e) => setValues((p) => ({ ...p, [`${field.key}__${locale}`]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                  )}
                  <p className="text-[10px] text-muted-foreground/50 font-mono">{field.key}</p>
                </div>
              ))}
              {group.fields.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                  <input value={values[field.key] ?? ""} placeholder={field.placeholder}
                    onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                    className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                  <p className="text-[10px] text-muted-foreground/50 font-mono">{field.key}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

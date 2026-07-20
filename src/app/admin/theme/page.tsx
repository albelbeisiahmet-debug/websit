"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Save, Palette, Type, Layout } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { cn } from "@/lib/utils";

const THEME_GROUPS = [
  {
    id: "colors",
    label: "Colors",
    icon: Palette,
    fields: [
      { key: "theme_primary", label: "Primary (Gold)", type: "color", default: "#D4AF37" },
      { key: "theme_background", label: "Background", type: "color", default: "#0A0A0A" },
      { key: "theme_surface", label: "Surface", type: "color", default: "#171717" },
      { key: "theme_surface_elevated", label: "Surface Elevated", type: "color", default: "#1E1E1E" },
      { key: "theme_sidebar", label: "Sidebar", type: "color", default: "#0F0F0F" },
      { key: "theme_muted", label: "Muted Text", type: "color", default: "#A1A1AA" },
      { key: "theme_foreground", label: "Foreground", type: "color", default: "#FAFAFA" },
      { key: "theme_border", label: "Border", type: "color", default: "#262626" },
    ],
  },
  {
    id: "typography",
    label: "Typography",
    icon: Type,
    fields: [
      { key: "theme_font_display", label: "Display Font", type: "text", default: "Playfair Display", placeholder: "Playfair Display" },
      { key: "theme_font_body", label: "Body Font", type: "text", default: "Inter", placeholder: "Inter" },
      { key: "theme_font_mono", label: "Monospace Font", type: "text", default: "JetBrains Mono", placeholder: "JetBrains Mono" },
      { key: "theme_font_size_base", label: "Base Font Size", type: "text", default: "16px", placeholder: "16px" },
      { key: "theme_font_size_heading", label: "Heading Scale", type: "select", options: ["1.125", "1.25", "1.333", "1.414", "1.5"], default: "1.25" },
    ],
  },
  {
    id: "layout",
    label: "Layout",
    icon: Layout,
    fields: [
      { key: "theme_border_radius", label: "Border Radius", type: "select", options: ["0px", "4px", "8px", "12px", "16px"], default: "8px" },
      { key: "theme_max_width", label: "Max Content Width", type: "text", default: "1280px", placeholder: "1280px" },
      { key: "theme_navbar_style", label: "Navbar Style", type: "select", options: ["transparent", "solid", "blur"], default: "transparent" },
      { key: "theme_footer_style", label: "Footer Style", type: "select", options: ["dark", "light", "minimal"], default: "dark" },
      { key: "theme_animation_speed", label: "Animation Speed", type: "select", options: ["0ms", "150ms", "200ms", "300ms", "500ms"], default: "200ms" },
    ],
  },
];

export default function ThemePage() {
  const qc = useQueryClient();
  const [activeGroup, setActiveGroup] = useState("colors");
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const map: Record<string, string> = {};
      (data.settings as Array<{ key: string; value: unknown }>).forEach((s) => {
        map[s.key] = typeof s.value === "string" ? s.value : String(s.value);
      });
      // Apply defaults for missing theme keys
      THEME_GROUPS.forEach((g) => g.fields.forEach((f) => {
        if (!map[f.key]) map[f.key] = f.default ?? "";
      }));
      setValues(map);
    } else {
      // Load defaults
      const map: Record<string, string> = {};
      THEME_GROUPS.forEach((g) => g.fields.forEach((f) => { map[f.key] = f.default ?? ""; }));
      setValues(map);
    }
  }, [data]);

  async function saveGroup() {
    const group = THEME_GROUPS.find((g) => g.id === activeGroup);
    if (!group) return;
    setSaving(true);
    try {
      const payload = group.fields.map((f) => ({ key: f.key, value: values[f.key] ?? f.default ?? "" }));
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: payload }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Theme saved");
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  const group = THEME_GROUPS.find((g) => g.id === activeGroup)!;

  return (
    <>
      <AdminPageHeader
        title="Theme Settings"
        description="Customize colors, typography, and layout of your website."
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
            {THEME_GROUPS.map((g) => {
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

          {/* Color preview */}
          {activeGroup === "colors" && (
            <div className="mt-4 rounded-xl border border-white/8 bg-[#111111] p-4">
              <p className="text-xs font-medium text-muted-foreground mb-3">Preview</p>
              <div className="grid grid-cols-4 gap-1.5">
                {THEME_GROUPS[0].fields.slice(0, 8).map((f) => (
                  <div key={f.key} title={f.label}
                    className="aspect-square rounded-lg border border-white/10"
                    style={{ background: values[f.key] ?? f.default }} />
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="lg:col-span-3 rounded-xl border border-white/8 bg-[#111111] p-6">
          <h2 className="text-base font-semibold mb-5">{group.label}</h2>
          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-10 rounded-lg bg-white/5" />)}
            </div>
          ) : (
            <div className="space-y-4">
              {group.fields.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                  {field.type === "color" ? (
                    <div className="flex items-center gap-3">
                      <input type="color" value={values[field.key] ?? field.default ?? "#000000"}
                        onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                        className="h-9 w-12 rounded-lg border border-white/10 bg-transparent cursor-pointer" />
                      <input value={values[field.key] ?? field.default ?? ""}
                        onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                        className="flex-1 rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40" />
                    </div>
                  ) : field.type === "select" ? (
                    <select value={values[field.key] ?? field.default ?? ""}
                      onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                      {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input value={values[field.key] ?? field.default ?? ""} placeholder={field.placeholder}
                      onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
                  )}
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

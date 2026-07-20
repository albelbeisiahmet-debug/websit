"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Save, Globe, Phone, Mail, MapPin, AtSign } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { cn } from "@/lib/utils";

type SettingRecord = { key: string; value: unknown };

const SETTING_GROUPS = [
  {
    id: "site",
    label: "Site Identity",
    icon: Globe,
    fields: [
      { key: "site_name", label: "Site Name", type: "text", placeholder: "Target Agency" },
      { key: "site_tagline", label: "Tagline", type: "text", placeholder: "Digital excellence." },
      { key: "site_description", label: "Description", type: "textarea", placeholder: "Short site description…" },
      { key: "site_logo", label: "Logo URL", type: "url", placeholder: "https://…/logo.svg" },
      { key: "site_favicon", label: "Favicon URL", type: "url", placeholder: "https://…/favicon.ico" },
    ],
  },
  {
    id: "contact",
    label: "Contact Info",
    icon: Mail,
    fields: [
      { key: "contact_email", label: "Email", type: "email", placeholder: "info@targetagency.com.tr" },
      { key: "contact_phone", label: "Phone", type: "text", placeholder: "+90 xxx xxx xx xx" },
      { key: "contact_whatsapp", label: "WhatsApp", type: "text", placeholder: "+90 xxx xxx xx xx" },
      { key: "contact_address", label: "Address", type: "textarea", placeholder: "Full address…" },
    ],
  },
  {
    id: "social",
    label: "Social Media",
    icon: AtSign,
    fields: [
      { key: "social_instagram", label: "Instagram", type: "url", placeholder: "https://instagram.com/…" },
      { key: "social_linkedin", label: "LinkedIn", type: "url", placeholder: "https://linkedin.com/…" },
      { key: "social_twitter", label: "Twitter / X", type: "url", placeholder: "https://x.com/…" },
      { key: "social_facebook", label: "Facebook", type: "url", placeholder: "https://facebook.com/…" },
      { key: "social_youtube", label: "YouTube", type: "url", placeholder: "https://youtube.com/…" },
    ],
  },
  {
    id: "business",
    label: "Business Hours",
    icon: Phone,
    fields: [
      { key: "hours_weekdays", label: "Weekdays", type: "text", placeholder: "Mon–Fri: 09:00–18:00" },
      { key: "hours_saturday", label: "Saturday", type: "text", placeholder: "Sat: 10:00–16:00" },
      { key: "hours_sunday", label: "Sunday", type: "text", placeholder: "Closed" },
    ],
  },
];

export default function SettingsPage() {
  const qc = useQueryClient();
  const [activeGroup, setActiveGroup] = useState("site");
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: () => fetch("/api/admin/settings").then((r) => r.json()),
  });

  useEffect(() => {
    if (data?.settings) {
      const map: Record<string, string> = {};
      (data.settings as SettingRecord[]).forEach((s) => {
        map[s.key] = typeof s.value === "string" ? s.value : JSON.stringify(s.value);
      });
      setValues(map);
    }
  }, [data]);

  async function saveGroup() {
    const group = SETTING_GROUPS.find((g) => g.id === activeGroup);
    if (!group) return;
    setSaving(true);
    try {
      const payload = group.fields
        .filter((f) => values[f.key] !== undefined)
        .map((f) => ({ key: f.key, value: values[f.key] ?? "" }));
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: payload }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Settings saved");
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  const group = SETTING_GROUPS.find((g) => g.id === activeGroup)!;

  return (
    <>
      <AdminPageHeader
        title="Website Settings"
        description="Configure site identity, contact info, and social links."
        action={
          <button onClick={saveGroup} disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
            <Save size={14} /> {saving ? "Saving…" : "Save Changes"}
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar nav */}
        <aside className="lg:col-span-1">
          <nav className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
            {SETTING_GROUPS.map((g) => {
              const Icon = g.icon;
              return (
                <button key={g.id} onClick={() => setActiveGroup(g.id)}
                  className={cn("w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors",
                    activeGroup === g.id
                      ? "bg-gold/10 text-gold border-l-2 border-gold"
                      : "text-muted-foreground hover:bg-white/3 hover:text-foreground")}>
                  <Icon size={14} />
                  {g.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Form */}
        <div className="lg:col-span-3 rounded-xl border border-white/8 bg-[#111111] p-6">
          <h2 className="text-base font-semibold mb-5">{group.label}</h2>
          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-10 rounded-lg bg-white/5" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {group.fields.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea rows={3} value={values[field.key] ?? ""} placeholder={field.placeholder}
                      onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40 transition-colors" />
                  ) : (
                    <input type={field.type} value={values[field.key] ?? ""} placeholder={field.placeholder}
                      onChange={(e) => setValues((p) => ({ ...p, [field.key]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40 transition-colors" />
                  )}
                  <p className="text-[10px] text-muted-foreground/60 font-mono">{field.key}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

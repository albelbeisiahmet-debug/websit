"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Grid3x3, List, Trash2, Plus, Copy, Image, Film } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Media = {
  id: string;
  url: string;
  publicId: string;
  type: string;
  width: number | null;
  height: number | null;
  size: number | null;
  alt: string | null;
  folder: string | null;
  createdAt: string;
};

export default function MediaPage() {
  const qc = useQueryClient();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterType, setFilterType] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);
  const [form, setForm] = useState({ url: "", publicId: "", type: "image", alt: "", folder: "" });
  const [saving, setSaving] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-media", filterType],
    queryFn: () => {
      const qs = filterType !== "all" ? `?type=${filterType}` : "";
      return fetch(`/api/admin/media${qs}`).then((r) => r.json());
    },
  });

  const media: Media[] = data?.media ?? [];

  function formatBytes(bytes: number | null) {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, publicId: form.publicId || form.url.split("/").pop() }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Added to library");
      qc.invalidateQueries({ queryKey: ["admin-media"] });
      setForm({ url: "", publicId: "", type: "image", alt: "", folder: "" });
      setAddOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove from library?")) return;
    try {
      const res = await fetch(`/api/admin/media?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Removed");
      qc.invalidateQueries({ queryKey: ["admin-media"] });
      if (selectedMedia?.id === id) setSelectedMedia(null);
    } catch {
      toast.error("Failed");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Media Library"
        description={`${media.length} files in library`}
        action={
          <div className="flex items-center gap-2">
            <button onClick={() => setView(v => v === "grid" ? "list" : "grid")}
              className="rounded-lg border border-white/10 p-2 hover:bg-white/5 transition-colors">
              {view === "grid" ? <List size={15} /> : <Grid3x3 size={15} />}
            </button>
            <button onClick={() => setAddOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
              <Plus size={15} /> Add Media
            </button>
          </div>
        }
      />

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-2">
        {["all", "image", "video", "document"].map((t) => (
          <button key={t} onClick={() => setFilterType(t)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
              filterType === t ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
            {t}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className={cn("gap-3", view === "grid" ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : "space-y-2")}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className={cn("animate-pulse rounded-lg bg-white/5", view === "grid" ? "aspect-square" : "h-14")} />
          ))}
        </div>
      ) : media.length === 0 ? (
        <div className="rounded-xl border border-white/8 bg-[#111111] py-16 text-center">
          <Image size={32} className="mx-auto text-muted-foreground mb-2" />
          <p className="text-sm font-medium">No media files</p>
          <p className="text-xs text-muted-foreground mt-1">Add your first file to the library.</p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {media.map((m) => (
            <div key={m.id} onClick={() => setSelectedMedia(m)}
              className="group relative aspect-square rounded-lg bg-white/5 overflow-hidden cursor-pointer hover:ring-2 hover:ring-gold/40 transition-all">
              {m.type === "image" ? (
                <img src={m.url} alt={m.alt ?? ""} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center">
                  <Film size={24} className="text-muted-foreground" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                <p className="text-[10px] text-white truncate">{m.publicId}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/8 bg-[#111111] overflow-hidden divide-y divide-white/6">
          {media.map((m) => (
            <div key={m.id} className="group flex items-center gap-4 px-4 py-3 hover:bg-white/2 transition-colors cursor-pointer" onClick={() => setSelectedMedia(m)}>
              <div className="h-10 w-10 rounded-lg bg-white/5 overflow-hidden shrink-0">
                {m.type === "image" ? (
                  <img src={m.url} alt="" className="h-full w-full object-cover" />
                ) : <Film size={16} className="m-auto mt-2.5 text-muted-foreground" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{m.publicId}</p>
                <p className="text-xs text-muted-foreground">
                  {m.type} · {m.width && m.height ? `${m.width}×${m.height}` : ""} · {formatBytes(m.size)}
                </p>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {m.createdAt ? format(new Date(m.createdAt), "MMM d, yyyy") : ""}
              </span>
              <button onClick={(e) => { e.stopPropagation(); handleDelete(m.id); }}
                className="rounded p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add media sheet */}
      <Sheet open={addOpen} onOpenChange={setAddOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">Add Media</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">File URL</label>
              <input required type="url" value={form.url} onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
                placeholder="https://res.cloudinary.com/…"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Public ID</label>
              <input value={form.publicId} onChange={(e) => setForm((p) => ({ ...p, publicId: e.target.value }))}
                placeholder="folder/filename"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                  {["image", "video", "document", "other"].map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Folder</label>
                <input value={form.folder} onChange={(e) => setForm((p) => ({ ...p, folder: e.target.value }))}
                  placeholder="portfolio"
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Alt Text</label>
              <input value={form.alt} onChange={(e) => setForm((p) => ({ ...p, alt: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/8">
              <button type="button" onClick={() => setAddOpen(false)}
                className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors">Cancel</button>
              <button type="submit" disabled={saving}
                className="flex-1 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
                {saving ? "Adding…" : "Add to Library"}
              </button>
            </div>
          </form>
        </SheetContent>
      </Sheet>

      {/* Media detail sheet */}
      <Sheet open={!!selectedMedia} onOpenChange={(o) => !o && setSelectedMedia(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          {selectedMedia && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-lg truncate">{selectedMedia.publicId}</SheetTitle>
              </SheetHeader>
              <div className="space-y-4">
                {selectedMedia.type === "image" && (
                  <div className="rounded-lg overflow-hidden bg-white/5 aspect-video">
                    <img src={selectedMedia.url} alt={selectedMedia.alt ?? ""} className="h-full w-full object-contain" />
                  </div>
                )}
                <div className="rounded-lg border border-white/8 bg-white/3 p-4 space-y-3">
                  {[
                    ["URL", selectedMedia.url],
                    ["Public ID", selectedMedia.publicId],
                    ["Type", selectedMedia.type],
                    ["Dimensions", selectedMedia.width && selectedMedia.height ? `${selectedMedia.width}×${selectedMedia.height}px` : null],
                    ["Size", formatBytes(selectedMedia.size)],
                    ["Folder", selectedMedia.folder ?? null],
                    ["Alt text", selectedMedia.alt ?? null],
                    ["Added", selectedMedia.createdAt ? format(new Date(selectedMedia.createdAt), "MMM d, yyyy 'at' HH:mm") : null],
                  ].filter(([, v]) => v).map(([label, value]) => (
                    <div key={String(label)}>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</p>
                      <p className="text-sm break-all">{String(value)}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { navigator.clipboard.writeText(selectedMedia.url); toast.success("URL copied"); }}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium hover:bg-white/5 transition-colors">
                    <Copy size={12} /> Copy URL
                  </button>
                  <button onClick={() => handleDelete(selectedMedia.id)}
                    className="rounded-lg border border-red-500/20 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

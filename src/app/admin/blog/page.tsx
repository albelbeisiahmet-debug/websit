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

type Post = {
  id: string;
  title: Record<string, string>;
  slug: string;
  excerpt: Record<string, string>;
  content: Record<string, string>;
  coverImage: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  tags: string[];
  readingTime: number;
  publishedAt: string | null;
  createdAt: string;
  author?: { id: string; name: string | null } | null;
};

type FormState = {
  title: Record<string, string>;
  slug: string;
  excerpt: Record<string, string>;
  content: Record<string, string>;
  coverImage: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  tags: string;
  readingTime: number;
};

const DEFAULT_FORM: FormState = {
  title: { en: "", tr: "", ar: "" },
  slug: "",
  excerpt: { en: "", tr: "", ar: "" },
  content: { en: "", tr: "", ar: "" },
  coverImage: "",
  status: "DRAFT",
  tags: "",
  readingTime: 5,
};

const LOCALES = [{ code: "en", label: "EN" }, { code: "tr", label: "TR" }, { code: "ar", label: "AR" }];

function localized(v: unknown): string {
  if (!v || typeof v !== "object") return "";
  const obj = v as Record<string, string>;
  return obj.en ?? obj.tr ?? Object.values(obj)[0] ?? "";
}

function slugify(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function LocalizedArea({ label, field, form, setForm }: {
  label: string;
  field: "title" | "excerpt" | "content";
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const [locale, setLocale] = useState("en");
  const rows = field === "content" ? 10 : field === "excerpt" ? 3 : 1;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-muted-foreground">{label}</label>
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
      <textarea
        rows={rows}
        value={form[field][locale] || ""}
        onChange={(e) => setForm((prev) => {
          const updated = { ...prev[field], [locale]: e.target.value };
          const next = { ...prev, [field]: updated };
          if (field === "title" && locale === "en") next.slug = slugify(e.target.value);
          return next;
        })}
        className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40 transition-colors"
      />
    </div>
  );
}

const STATUS_BADGE = {
  DRAFT: "border-white/10 bg-white/5 text-muted-foreground",
  PUBLISHED: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  ARCHIVED: "border-white/5 bg-white/3 text-muted-foreground/50",
};

export default function BlogPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Post | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-blog", filter],
    queryFn: () => {
      const url = filter === "all" ? "/api/admin/blog" : `/api/admin/blog?status=${filter}`;
      return fetch(url).then((r) => r.json());
    },
  });

  const posts: Post[] = data?.posts ?? [];

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setSheetOpen(true);
  }

  function openEdit(item: Post) {
    setEditItem(item);
    setForm({
      title: item.title ?? { en: "", tr: "", ar: "" },
      slug: item.slug,
      excerpt: item.excerpt ?? { en: "", tr: "", ar: "" },
      content: item.content ?? { en: "", tr: "", ar: "" },
      coverImage: item.coverImage ?? "",
      status: item.status,
      tags: (item.tags ?? []).join(", "),
      readingTime: item.readingTime ?? 5,
    });
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const body = {
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        publishedAt: form.status === "PUBLISHED" ? new Date().toISOString() : null,
      };
      const url = editItem ? `/api/admin/blog/${editItem.id}` : "/api/admin/blog";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Post updated" : "Post created");
      qc.invalidateQueries({ queryKey: ["admin-blog"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this post?")) return;
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Post deleted");
      qc.invalidateQueries({ queryKey: ["admin-blog"] });
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "title",
      header: "Title",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium text-sm">{localized(row.title)}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{String(row.slug)}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      cell: (row) => (
        <span className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
          STATUS_BADGE[row.status as keyof typeof STATUS_BADGE] ?? STATUS_BADGE.DRAFT)}>
          {String(row.status)}
        </span>
      ),
    },
    {
      key: "readingTime",
      header: "Read",
      cell: (row) => <span className="text-xs text-muted-foreground">{Number(row.readingTime)} min</span>,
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
        title="Blog"
        description="Manage blog posts and articles."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New Post
          </button>
        }
      />

      <div className="flex gap-1 mb-6 p-1 rounded-lg bg-white/3 border border-white/6 w-fit">
        {["all", "DRAFT", "PUBLISHED", "ARCHIVED"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={cn("px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors",
              filter === s ? "bg-gold text-black" : "text-muted-foreground hover:text-foreground hover:bg-white/5")}>
            {s === "all" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <AdminDataTable
        data={posts as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["slug"]}
        searchPlaceholder="Search posts…"
        loading={isLoading}
        emptyMessage="No posts yet"
        emptyDescription="Create your first blog post."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => openEdit(row as unknown as Post)}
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
        <SheetContent side="right"
          className="w-full sm:max-w-xl overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit Post" : "New Post"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-5">
            <LocalizedArea label="Title" field="title" form={form} setForm={setForm} />

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Slug</label>
              <input value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} required
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm font-mono outline-none focus:border-gold/40" />
            </div>

            <LocalizedArea label="Excerpt" field="excerpt" form={form} setForm={setForm} />
            <LocalizedArea label="Content (Markdown)" field="content" form={form} setForm={setForm} />

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Cover Image URL</label>
              <input value={form.coverImage} onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))}
                placeholder="https://…"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Status</label>
                <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as FormState["status"] }))}
                  className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Reading Time (min)</label>
                <input type="number" min={1} value={form.readingTime}
                  onChange={(e) => setForm((p) => ({ ...p, readingTime: Number(e.target.value) }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Tags (comma-separated)</label>
              <input value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                placeholder="SEO, Marketing, Design"
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>

            <div className="flex gap-3 pt-4 border-t border-white/8">
              <button type="button" onClick={() => setSheetOpen(false)}
                className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={saving}
                className="flex-1 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
                {saving ? "Saving…" : "Save Post"}
              </button>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}

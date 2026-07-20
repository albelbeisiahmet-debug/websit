"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Trash2, ToggleLeft, ToggleRight, Download } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Subscriber = {
  email: string;
  name: string;
  subscribedAt: string;
  active: boolean;
};

export default function NewsletterPage() {
  const qc = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-newsletter"],
    queryFn: () => fetch("/api/admin/newsletter").then((r) => r.json()),
  });

  const subscribers: Subscriber[] = data?.subscribers ?? [];
  const active = subscribers.filter((s) => s.active).length;

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail, name: newName }),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Subscriber added");
      qc.invalidateQueries({ queryKey: ["admin-newsletter"] });
      setNewEmail(""); setNewName(""); setAdding(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleActive(email: string) {
    try {
      const res = await fetch("/api/admin/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle", email }),
      });
      if (!res.ok) throw new Error();
      toast.success("Updated");
      qc.invalidateQueries({ queryKey: ["admin-newsletter"] });
    } catch {
      toast.error("Failed");
    }
  }

  async function handleDelete(email: string) {
    if (!confirm(`Remove ${email}?`)) return;
    try {
      const res = await fetch("/api/admin/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", email }),
      });
      if (!res.ok) throw new Error();
      toast.success("Removed");
      qc.invalidateQueries({ queryKey: ["admin-newsletter"] });
    } catch {
      toast.error("Failed");
    }
  }

  function exportCSV() {
    const rows = [["Email", "Name", "Subscribed", "Status"], ...subscribers.map((s) => [s.email, s.name, s.subscribedAt, s.active ? "Active" : "Inactive"])];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
    a.download = "subscribers.csv";
    a.click();
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "email",
      header: "Email",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="text-sm font-medium">{String(row.email)}</p>
          {row.name && <p className="text-xs text-muted-foreground">{String(row.name)}</p>}
        </div>
      ),
    },
    {
      key: "subscribedAt",
      header: "Subscribed",
      sortable: true,
      cell: (row) => (
        <span className="text-xs text-muted-foreground">
          {row.subscribedAt ? format(new Date(String(row.subscribedAt)), "MMM d, yyyy") : "—"}
        </span>
      ),
    },
    {
      key: "active",
      header: "Status",
      sortable: true,
      cell: (row) => (
        <span className={cn("inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
          row.active ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : "text-muted-foreground border-white/10 bg-white/5")}>
          {row.active ? "Active" : "Unsubscribed"}
        </span>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Newsletter"
        description={`${active} active subscribers · ${subscribers.length} total`}
        action={
          <div className="flex items-center gap-2">
            <button onClick={exportCSV}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors">
              <Download size={14} /> Export CSV
            </button>
            <button onClick={() => setAdding(true)}
              className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
              <Plus size={15} /> Add Subscriber
            </button>
          </div>
        }
      />

      {adding && (
        <form onSubmit={handleAdd} className="mb-4 rounded-xl border border-white/8 bg-[#111111] p-4 flex gap-3 items-end flex-wrap">
          <div className="flex-1 min-w-[160px] space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Email</label>
            <input required type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
          </div>
          <div className="flex-1 min-w-[140px] space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Name (optional)</label>
            <input value={newName} onChange={(e) => setNewName(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
          </div>
          <button type="submit" disabled={submitting}
            className="rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60 transition-colors">
            {submitting ? "Adding…" : "Add"}
          </button>
          <button type="button" onClick={() => setAdding(false)}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 transition-colors">
            Cancel
          </button>
        </form>
      )}

      <AdminDataTable
        data={subscribers as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["email", "name"]}
        searchPlaceholder="Search subscribers…"
        loading={isLoading}
        emptyMessage="No subscribers yet"
        emptyDescription="Newsletter subscribers will appear here."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => toggleActive(String(row.email))}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              {row.active ? <ToggleRight size={13} /> : <ToggleLeft size={13} />}
              {row.active ? "Deactivate" : "Activate"}
            </button>
            <button onClick={() => handleDelete(String(row.email))}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors">
              <Trash2 size={12} />
            </button>
          </div>
        )}
      />
    </>
  );
}

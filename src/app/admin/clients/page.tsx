"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Mail, Phone } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Client = {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  company: string | null;
  role: "USER" | "CLIENT" | "ADMIN";
  createdAt: string;
  _count: { bookings: number; messages: number };
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
};

const DEFAULT_FORM: FormState = { name: "", email: "", phone: "", company: "", role: "CLIENT" };
const ROLES = ["USER", "CLIENT", "ADMIN"];
const ROLE_COLORS: Record<string, string> = {
  USER: "text-muted-foreground border-white/10 bg-white/5",
  CLIENT: "text-blue-400 border-blue-500/20 bg-blue-500/10",
  ADMIN: "text-gold border-gold/20 bg-gold/10",
};

export default function ClientsPage() {
  const qc = useQueryClient();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editItem, setEditItem] = useState<Client | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [filterRole, setFilterRole] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-clients", filterRole],
    queryFn: () => {
      const qs = filterRole !== "all" ? `?role=${filterRole}` : "";
      return fetch(`/api/admin/clients${qs}`).then((r) => r.json());
    },
  });

  const clients: Client[] = data?.clients ?? [];

  function openCreate() {
    setEditItem(null);
    setForm(DEFAULT_FORM);
    setSheetOpen(true);
  }

  function openEdit(item: Client) {
    setEditItem(item);
    setForm({
      name: item.name ?? "",
      email: item.email,
      phone: item.phone ?? "",
      company: item.company ?? "",
      role: item.role,
    });
    setSheetOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const body = { ...form, phone: form.phone || null, company: form.company || null, name: form.name || null };
      const url = editItem ? `/api/admin/clients/${editItem.id}` : "/api/admin/clients";
      const method = editItem ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(editItem ? "Updated" : "Created");
      qc.invalidateQueries({ queryKey: ["admin-clients"] });
      setSheetOpen(false);
    } catch (err) {
      toast.error(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this user? This also deletes their bookings and messages.")) return;
    try {
      const res = await fetch(`/api/admin/clients/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Deleted");
      qc.invalidateQueries({ queryKey: ["admin-clients"] });
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      header: "User",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium text-sm">{String(row.name ?? "—")}</p>
          <p className="text-xs text-muted-foreground">{String(row.company ?? "")}</p>
        </div>
      ),
    },
    {
      key: "email",
      header: "Contact",
      cell: (row) => (
        <div className="space-y-0.5">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Mail size={10} /> {String(row.email)}
          </div>
          {row.phone && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Phone size={10} /> {String(row.phone)}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      sortable: true,
      cell: (row) => (
        <span className={cn("inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
          ROLE_COLORS[String(row.role)] ?? ROLE_COLORS.USER)}>
          {String(row.role)}
        </span>
      ),
    },
    {
      key: "_count",
      header: "Activity",
      cell: (row) => {
        const cnt = row._count as { bookings: number; messages: number } | undefined;
        return (
          <span className="text-xs text-muted-foreground">
            {cnt?.bookings ?? 0} bookings · {cnt?.messages ?? 0} msgs
          </span>
        );
      },
    },
    {
      key: "createdAt",
      header: "Joined",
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
        title="Clients"
        description="Manage users, clients, and team members."
        action={
          <button onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light transition-colors">
            <Plus size={15} /> New User
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["all", ...ROLES].map((r) => (
          <button key={r} onClick={() => setFilterRole(r)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium transition-colors",
              filterRole === r ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
            {r === "all" ? "All" : r}
          </button>
        ))}
      </div>

      <AdminDataTable
        data={clients as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["email", "company"]}
        searchPlaceholder="Search users…"
        loading={isLoading}
        emptyMessage="No users found"
        emptyDescription="Users who register or book will appear here."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => openEdit(row as unknown as Client)}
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
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          <SheetHeader className="mb-6">
            <SheetTitle className="font-display text-lg">{editItem ? "Edit User" : "New User"}</SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Full Name</label>
              <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Email</label>
              <input required type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                disabled={!!editItem}
                className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40 disabled:opacity-50" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Phone</label>
                <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Company</label>
                <input value={form.company} onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                  className="w-full rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Role</label>
              <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm outline-none focus:border-gold/40">
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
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

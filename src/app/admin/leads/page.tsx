"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Mail, Phone, Clock, CheckCircle, Archive, MailOpen, Eye } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

// Leads are sourced from contact Messages — the primary inbound lead channel
type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
};

const STATUS_CONFIG = {
  UNREAD: { label: "New", color: "text-blue-400 border-blue-500/20 bg-blue-500/10", icon: Mail },
  READ: { label: "Viewed", color: "text-muted-foreground border-white/10 bg-white/5", icon: MailOpen },
  REPLIED: { label: "Replied", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10", icon: CheckCircle },
  ARCHIVED: { label: "Archived", color: "text-muted-foreground border-white/8 bg-white/3", icon: Archive },
};

export default function LeadsPage() {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<Lead | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-leads", filterStatus],
    queryFn: () => {
      const qs = filterStatus !== "all" ? `?status=${filterStatus}` : "";
      return fetch(`/api/admin/messages${qs}`).then((r) => r.json());
    },
  });

  const leads: Lead[] = data?.messages ?? [];

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Marked as ${status.toLowerCase()}`);
      qc.invalidateQueries({ queryKey: ["admin-leads"] });
      if (selected?.id === id) setSelected((p) => p ? { ...p, status: status as Lead["status"] } : null);
    } catch {
      toast.error("Failed to update");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      header: "Lead",
      sortable: true,
      cell: (row) => {
        const cfg = STATUS_CONFIG[String(row.status) as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.UNREAD;
        return (
          <div className="flex items-start gap-2.5">
            <div className={cn("mt-0.5 h-2 w-2 rounded-full shrink-0",
              row.status === "UNREAD" ? "bg-blue-400" : "bg-transparent")} />
            <div>
              <p className={cn("font-medium text-sm", row.status === "UNREAD" ? "text-foreground" : "text-foreground/80")}>
                {String(row.name)}
              </p>
              <p className="text-xs text-muted-foreground">{String(row.email)}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: "subject",
      header: "Subject",
      cell: (row) => (
        <p className="text-sm text-muted-foreground truncate max-w-xs">
          {String(row.subject ?? row.message ?? "—").slice(0, 60)}
        </p>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      cell: (row) => {
        const cfg = STATUS_CONFIG[String(row.status) as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.UNREAD;
        return (
          <span className={cn("inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", cfg.color)}>
            {cfg.label}
          </span>
        );
      },
    },
    {
      key: "createdAt",
      header: "Received",
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock size={10} />
          {row.createdAt ? format(new Date(String(row.createdAt)), "MMM d, HH:mm") : "—"}
        </div>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Leads CRM"
        description="All inbound inquiries from the contact form."
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["all", "UNREAD", "READ", "REPLIED", "ARCHIVED"].map((s) => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={cn("rounded-full px-3 py-1 text-xs font-medium transition-colors",
              filterStatus === s ? "bg-gold text-black" : "bg-white/5 text-muted-foreground hover:bg-white/10")}>
            {s === "all" ? "All" : STATUS_CONFIG[s as keyof typeof STATUS_CONFIG]?.label ?? s}
          </button>
        ))}
      </div>

      <AdminDataTable
        data={leads as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["name", "email", "subject"]}
        searchPlaceholder="Search leads…"
        loading={isLoading}
        emptyMessage="No leads yet"
        emptyDescription="Contact form submissions will appear here."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button onClick={() => setSelected(row as unknown as Lead)}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
              <Eye size={12} /> View
            </button>
          </div>
        )}
      />

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-[#111111] border-l border-white/8">
          {selected && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-lg">Lead Detail</SheetTitle>
              </SheetHeader>
              <div className="space-y-4">
                <div className="rounded-lg border border-white/8 bg-white/3 p-4 space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Name</p>
                    <p className="font-medium">{selected.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <a href={`mailto:${selected.email}`} className="text-gold hover:underline">{selected.email}</a>
                  </div>
                  {selected.phone && (
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p>{selected.phone}</p>
                    </div>
                  )}
                  {selected.subject && (
                    <div>
                      <p className="text-xs text-muted-foreground">Subject</p>
                      <p className="font-medium">{selected.subject}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-muted-foreground">Received</p>
                    <p className="text-sm">{format(new Date(selected.createdAt), "MMM d, yyyy 'at' HH:mm")}</p>
                  </div>
                </div>

                <div className="rounded-lg border border-white/8 bg-white/3 p-4">
                  <p className="text-xs text-muted-foreground mb-2">Message</p>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(["READ", "REPLIED", "ARCHIVED"] as const).map((s) => {
                      const cfg = STATUS_CONFIG[s];
                      return (
                        <button key={s} onClick={() => updateStatus(selected.id, s)}
                          disabled={selected.status === s}
                          className={cn("rounded-lg border px-3 py-2 text-xs font-medium transition-colors disabled:opacity-40",
                            selected.status === s ? cfg.color : "border-white/10 text-muted-foreground hover:bg-white/5")}>
                          {cfg.label}
                        </button>
                      );
                    })}
                    <a href={`mailto:${selected.email}?subject=Re: ${selected.subject ?? "Your inquiry"}`}
                      className="col-span-2 rounded-lg bg-gold px-3 py-2 text-xs font-semibold text-black text-center hover:bg-gold-light transition-colors">
                      Reply via Email
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

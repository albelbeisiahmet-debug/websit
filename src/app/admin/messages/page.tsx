"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Trash2, Eye, Mail } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Message = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
};

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  UNREAD: { label: "Unread", className: "border-blue-500/20 bg-blue-500/10 text-blue-400" },
  READ: { label: "Read", className: "border-white/10 bg-white/5 text-muted-foreground" },
  REPLIED: { label: "Replied", className: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" },
  ARCHIVED: { label: "Archived", className: "border-white/5 bg-white/3 text-muted-foreground/50" },
};

function StatusBadge({ status }: { status: string }) {
  const b = STATUS_BADGE[status] ?? STATUS_BADGE.READ;
  return (
    <span className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", b.className)}>
      {b.label}
    </span>
  );
}

export default function MessagesPage() {
  const qc = useQueryClient();
  const [selectedMsg, setSelectedMsg] = useState<Message | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-messages", filter],
    queryFn: () => {
      const url = filter === "all" ? "/api/admin/messages" : `/api/admin/messages?status=${filter}`;
      return fetch(url).then((r) => r.json());
    },
  });

  const messages: Message[] = data?.messages ?? [];

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      toast.success("Status updated");
      qc.invalidateQueries({ queryKey: ["admin-messages"] });
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this message? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Message deleted");
      qc.invalidateQueries({ queryKey: ["admin-messages"] });
      if (selectedMsg?.id === id) setSelectedMsg(null);
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      header: "From",
      sortable: true,
      cell: (row) => (
        <div>
          <p className={cn("font-medium text-sm", row.status === "UNREAD" && "font-bold")}>
            {String(row.name)}
          </p>
          <p className="text-xs text-muted-foreground">{String(row.email)}</p>
        </div>
      ),
    },
    {
      key: "subject",
      header: "Subject",
      cell: (row) => (
        <p className={cn("text-sm", row.status === "UNREAD" && "font-semibold")}>
          {String(row.subject)}
        </p>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      cell: (row) => <StatusBadge status={String(row.status)} />,
    },
    {
      key: "createdAt",
      header: "Date",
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
        title="Messages"
        description="View and manage contact form submissions."
      />

      {/* Filter tabs */}
      <div className="flex gap-1 mb-6 p-1 rounded-lg bg-white/3 border border-white/6 w-fit">
        {["all", "UNREAD", "READ", "REPLIED", "ARCHIVED"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors",
              filter === s
                ? "bg-gold text-black"
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
          >
            {s === "all" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <AdminDataTable
        data={messages as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["name", "email", "subject"]}
        searchPlaceholder="Search messages…"
        loading={isLoading}
        emptyMessage="No messages"
        emptyDescription="Contact form submissions will appear here."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setSelectedMsg(row as unknown as Message)}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors"
            >
              <Eye size={12} />
              View
            </button>
            <button
              onClick={() => handleDelete(String(row.id))}
              className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors"
            >
              <Trash2 size={12} />
            </button>
          </div>
        )}
      />

      {/* Message detail sheet */}
      <Sheet open={!!selectedMsg} onOpenChange={(open) => !open && setSelectedMsg(null)}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-lg bg-[#111111] border-l border-white/8 overflow-y-auto"
        >
          {selectedMsg && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-base">{selectedMsg.subject}</SheetTitle>
                <StatusBadge status={selectedMsg.status} />
              </SheetHeader>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">From</p>
                    <p className="text-sm font-medium">{selectedMsg.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Date</p>
                    <p className="text-sm">
                      {format(new Date(selectedMsg.createdAt), "MMM d, yyyy · HH:mm")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Email</p>
                    <a href={`mailto:${selectedMsg.email}`} className="text-sm text-gold hover:underline">
                      {selectedMsg.email}
                    </a>
                  </div>
                  {selectedMsg.phone && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Phone</p>
                      <p className="text-sm">{selectedMsg.phone}</p>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-2">Message</p>
                  <div className="rounded-lg border border-white/8 bg-white/3 p-4">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedMsg.message}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-4 border-t border-white/8">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Update Status</p>
                  <div className="flex flex-wrap gap-2">
                    {["UNREAD", "READ", "REPLIED", "ARCHIVED"].map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          updateStatus(selectedMsg.id, s);
                          setSelectedMsg((m) => m ? { ...m, status: s as Message["status"] } : m);
                        }}
                        className={cn(
                          "rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                          selectedMsg.status === s
                            ? "border-gold/30 bg-gold/10 text-gold"
                            : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-foreground"
                        )}
                      >
                        {s.charAt(0) + s.slice(1).toLowerCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  href={`mailto:${selectedMsg.email}?subject=Re: ${selectedMsg.subject}`}
                  className="flex items-center justify-center gap-2 w-full rounded-lg bg-gold py-2.5 text-sm font-semibold text-black hover:bg-gold-light transition-colors"
                >
                  <Mail size={14} />
                  Reply via Email
                </a>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

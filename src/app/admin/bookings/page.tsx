"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Eye, Trash2, Calendar, Clock } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/page-header";
import { AdminDataTable, type DataTableColumn } from "@/components/admin/data-table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  meetingType: string;
  date: string;
  time: string;
  message: string | null;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  notes: string | null;
  createdAt: string;
};

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Pending", className: "border-amber-500/20 bg-amber-500/10 text-amber-400" },
  CONFIRMED: { label: "Confirmed", className: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" },
  CANCELLED: { label: "Cancelled", className: "border-red-500/20 bg-red-500/10 text-red-400" },
  COMPLETED: { label: "Completed", className: "border-purple-500/20 bg-purple-500/10 text-purple-400" },
};

function StatusBadge({ status }: { status: string }) {
  const b = STATUS_BADGE[status] ?? STATUS_BADGE.PENDING;
  return (
    <span className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", b.className)}>
      {b.label}
    </span>
  );
}

export default function BookingsPage() {
  const qc = useQueryClient();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filter, setFilter] = useState("all");
  const [notes, setNotes] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-bookings", filter],
    queryFn: () => {
      const url = filter === "all" ? "/api/admin/bookings" : `/api/admin/bookings?status=${filter}`;
      return fetch(url).then((r) => r.json());
    },
  });

  const bookings: Booking[] = data?.bookings ?? [];

  async function updateStatus(id: string, status: string, newNotes?: string) {
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes: newNotes }),
      });
      if (!res.ok) throw new Error();
      toast.success("Booking updated");
      qc.invalidateQueries({ queryKey: ["admin-bookings"] });
      setSelectedBooking((b) =>
        b ? { ...b, status: status as Booking["status"], notes: newNotes ?? b.notes } : b
      );
    } catch {
      toast.error("Failed to update booking");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this booking?")) return;
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Booking deleted");
      qc.invalidateQueries({ queryKey: ["admin-bookings"] });
      if (selectedBooking?.id === id) setSelectedBooking(null);
    } catch {
      toast.error("Failed to delete");
    }
  }

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      header: "Client",
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-medium text-sm">{String(row.name)}</p>
          <p className="text-xs text-muted-foreground">{String(row.email)}</p>
        </div>
      ),
    },
    {
      key: "meetingType",
      header: "Meeting Type",
      cell: (row) => (
        <span className="text-sm capitalize">{String(row.meetingType).replace(/_/g, " ")}</span>
      ),
    },
    {
      key: "date",
      header: "Scheduled",
      sortable: true,
      cell: (row) => (
        <div className="text-sm">
          <div className="flex items-center gap-1">
            <Calendar size={11} className="text-muted-foreground" />
            {String(row.date)}
          </div>
          <div className="flex items-center gap-1 text-muted-foreground mt-0.5">
            <Clock size={11} />
            {String(row.time)}
          </div>
        </div>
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
      header: "Booked",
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
        title="Bookings"
        description="Manage strategy session bookings."
      />

      {/* Status filter */}
      <div className="flex gap-1 mb-6 p-1 rounded-lg bg-white/3 border border-white/6 w-fit">
        {["all", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((s) => (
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
        data={bookings as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKeys={["name", "email", "meetingType"]}
        searchPlaceholder="Search bookings…"
        loading={isLoading}
        emptyMessage="No bookings"
        emptyDescription="Strategy session bookings will appear here."
        actions={(row) => (
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => {
                const b = row as unknown as Booking;
                setSelectedBooking(b);
                setNotes(b.notes ?? "");
              }}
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

      {/* Booking detail sheet */}
      <Sheet open={!!selectedBooking} onOpenChange={(open) => !open && setSelectedBooking(null)}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-lg bg-[#111111] border-l border-white/8 overflow-y-auto"
        >
          {selectedBooking && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-base">{selectedBooking.name}</SheetTitle>
                <StatusBadge status={selectedBooking.status} />
              </SheetHeader>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Email", value: selectedBooking.email, href: `mailto:${selectedBooking.email}` },
                    { label: "Phone", value: selectedBooking.phone ?? "—" },
                    { label: "Company", value: selectedBooking.company ?? "—" },
                    { label: "Meeting Type", value: selectedBooking.meetingType.replace(/_/g, " ") },
                    { label: "Date", value: selectedBooking.date },
                    { label: "Time", value: selectedBooking.time },
                    { label: "Booked At", value: format(new Date(selectedBooking.createdAt), "MMM d, yyyy · HH:mm") },
                  ].map(({ label, value, href }) => (
                    <div key={label}>
                      <p className="text-xs text-muted-foreground mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-gold hover:underline">{value}</a>
                      ) : (
                        <p className="text-sm capitalize">{value}</p>
                      )}
                    </div>
                  ))}
                </div>

                {selectedBooking.message && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Notes from client</p>
                    <div className="rounded-lg border border-white/8 bg-white/3 p-3">
                      <p className="text-sm leading-relaxed">{selectedBooking.message}</p>
                    </div>
                  </div>
                )}

                {/* Status update */}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Update Status</p>
                  <div className="flex flex-wrap gap-2">
                    {["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(selectedBooking.id, s)}
                        className={cn(
                          "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                          selectedBooking.status === s
                            ? "border-gold/30 bg-gold/10 text-gold"
                            : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-foreground"
                        )}
                      >
                        {s.charAt(0) + s.slice(1).toLowerCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Internal notes */}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Internal Notes</p>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add internal notes…"
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm outline-none focus:border-gold/40"
                  />
                  <button
                    onClick={async () => {
                      setSavingNotes(true);
                      await updateStatus(selectedBooking.id, selectedBooking.status, notes);
                      setSavingNotes(false);
                    }}
                    disabled={savingNotes}
                    className="mt-2 rounded-md bg-white/8 px-3 py-1.5 text-xs font-medium hover:bg-white/12 disabled:opacity-60 transition-colors"
                  >
                    {savingNotes ? "Saving…" : "Save Notes"}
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

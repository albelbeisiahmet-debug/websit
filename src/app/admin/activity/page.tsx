"use client";

import { useQuery } from "@tanstack/react-query";
import { AdminPageHeader } from "@/components/admin/page-header";
import { Mail, Calendar, FileText, Briefcase, MessageSquare, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow, format } from "date-fns";

type ActivityItem = {
  id: string;
  type: "message" | "booking" | "blog" | "service" | "testimonial" | "error";
  title: string;
  description: string;
  timestamp: string;
  status?: string;
};

const TYPE_CONFIG = {
  message: { icon: Mail, color: "text-blue-400", bg: "bg-blue-500/10" },
  booking: { icon: Calendar, color: "text-purple-400", bg: "bg-purple-500/10" },
  blog: { icon: FileText, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  service: { icon: Briefcase, color: "text-gold", bg: "bg-gold/10" },
  testimonial: { icon: MessageSquare, color: "text-pink-400", bg: "bg-pink-500/10" },
  error: { icon: AlertCircle, color: "text-red-400", bg: "bg-red-500/10" },
};

async function fetchActivity() {
  const [msgs, bookings, posts] = await Promise.all([
    fetch("/api/admin/messages").then((r) => r.json()).catch(() => ({ messages: [] })),
    fetch("/api/admin/bookings").then((r) => r.json()).catch(() => ({ bookings: [] })),
    fetch("/api/admin/blog").then((r) => r.json()).catch(() => ({ posts: [] })),
  ]);

  const items: ActivityItem[] = [];

  for (const m of (msgs.messages ?? []).slice(0, 10)) {
    items.push({
      id: m.id,
      type: "message",
      title: `New message from ${m.name}`,
      description: m.subject ?? m.email,
      timestamp: m.createdAt,
      status: m.status,
    });
  }
  for (const b of (bookings.bookings ?? []).slice(0, 10)) {
    items.push({
      id: b.id,
      type: "booking",
      title: `Booking from ${b.name}`,
      description: `${b.date ?? ""} at ${b.timeSlot ?? ""}`,
      timestamp: b.createdAt,
      status: b.status,
    });
  }
  for (const p of (posts.posts ?? []).slice(0, 10)) {
    items.push({
      id: p.id,
      type: "blog",
      title: `Blog post ${p.status === "PUBLISHED" ? "published" : "drafted"}`,
      description: typeof p.title === "object" ? (p.title as Record<string, string>).en ?? "" : String(p.title),
      timestamp: p.createdAt,
      status: p.status,
    });
  }

  // Sort by timestamp descending
  items.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  return items.slice(0, 50);
}

const STATUS_COLORS: Record<string, string> = {
  UNREAD: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  READ: "text-muted-foreground bg-white/5 border-white/10",
  REPLIED: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  ARCHIVED: "text-muted-foreground bg-white/3 border-white/8",
  PENDING: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  CONFIRMED: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  CANCELLED: "text-red-400 bg-red-500/10 border-red-500/20",
  COMPLETED: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  DRAFT: "text-muted-foreground bg-white/5 border-white/10",
  PUBLISHED: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

// Group items by date
function groupByDate(items: ActivityItem[]): [string, ActivityItem[]][] {
  const map = new Map<string, ActivityItem[]>();
  for (const item of items) {
    const day = format(new Date(item.timestamp), "MMM d, yyyy");
    if (!map.has(day)) map.set(day, []);
    map.get(day)!.push(item);
  }
  return Array.from(map.entries());
}

export default function ActivityPage() {
  const { data: items = [], isLoading, error } = useQuery({
    queryKey: ["admin-activity"],
    queryFn: fetchActivity,
    refetchInterval: 60_000,
  });

  const grouped = groupByDate(items);

  return (
    <>
      <AdminPageHeader
        title="Activity Log"
        description="Recent site activity — messages, bookings, and content updates."
      />

      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="h-8 w-8 rounded-full bg-white/8 shrink-0" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-3.5 w-1/3 rounded bg-white/8" />
                <div className="h-3 w-1/2 rounded bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      ) : error || items.length === 0 ? (
        <div className="rounded-xl border border-white/8 bg-[#111111] py-16 text-center">
          <AlertCircle size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-sm font-medium">No activity yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            {error ? "Could not load activity — database may not be connected." : "Activity from messages, bookings, and content will appear here."}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([day, dayItems]) => (
            <div key={day}>
              <div className="mb-3 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/6" />
                <span className="text-xs font-medium text-muted-foreground">{day}</span>
                <div className="h-px flex-1 bg-white/6" />
              </div>
              <div className="space-y-2">
                {dayItems.map((item) => {
                  const cfg = TYPE_CONFIG[item.type] ?? TYPE_CONFIG.error;
                  const Icon = cfg.icon;
                  return (
                    <div key={`${item.id}-${item.type}`}
                      className="flex items-start gap-3 rounded-xl border border-white/6 bg-[#111111] px-4 py-3 hover:bg-white/2 transition-colors">
                      <div className={cn("h-8 w-8 rounded-full flex items-center justify-center shrink-0 mt-0.5", cfg.bg)}>
                        <Icon size={14} className={cfg.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-snug">{item.title}</p>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">{item.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        {item.status && (
                          <span className={cn("rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                            STATUS_COLORS[item.status] ?? "text-muted-foreground bg-white/5 border-white/10")}>
                            {item.status}
                          </span>
                        )}
                        <span className="text-[10px] text-muted-foreground">
                          {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

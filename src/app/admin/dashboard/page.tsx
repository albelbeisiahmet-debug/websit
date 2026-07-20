"use client";

import { useQuery } from "@tanstack/react-query";
import {
  MessageSquare,
  Calendar,
  FileText,
  Briefcase,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { StatsCard } from "@/components/admin/stats-card";
import { AiQuickAskWidget, AiToolsWidget } from "@/components/admin/ai-widgets";
import { cn } from "@/lib/utils";
import { format, subDays } from "date-fns";

interface Stats {
  messages: { total: number; unread: number };
  bookings: { total: number; pending: number };
  blog: { total: number; published: number };
  services: { total: number };
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    createdAt: string;
    status: string;
  }>;
  recentBookings: Array<{
    id: string;
    name: string;
    email: string;
    date: string;
    time: string;
    status: string;
    meetingType: string;
  }>;
  activityData: Array<{ date: string; messages: number; bookings: number }>;
}

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  UNREAD: { label: "Unread", className: "bg-blue-500/15 text-blue-400 border-blue-500/20" },
  READ: { label: "Read", className: "bg-white/8 text-muted-foreground border-white/8" },
  REPLIED: { label: "Replied", className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" },
  ARCHIVED: { label: "Archived", className: "bg-white/5 text-muted-foreground/50 border-white/5" },
  PENDING: { label: "Pending", className: "bg-amber-500/15 text-amber-400 border-amber-500/20" },
  CONFIRMED: { label: "Confirmed", className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" },
  CANCELLED: { label: "Cancelled", className: "bg-red-500/15 text-red-400 border-red-500/20" },
  COMPLETED: { label: "Completed", className: "bg-purple-500/15 text-purple-400 border-purple-500/20" },
};

function StatusBadge({ status }: { status: string }) {
  const badge = STATUS_BADGE[status] ?? { label: status, className: "bg-white/8 text-muted-foreground" };
  return (
    <span className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", badge.className)}>
      {badge.label}
    </span>
  );
}

function mockStats(): Stats {
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = subDays(new Date(), 13 - i);
    return {
      date: format(d, "MMM d"),
      messages: Math.floor(Math.random() * 8) + 1,
      bookings: Math.floor(Math.random() * 5),
    };
  });
  return {
    messages: { total: 47, unread: 8 },
    bookings: { total: 32, pending: 5 },
    blog: { total: 12, published: 9 },
    services: { total: 11 },
    recentMessages: [],
    recentBookings: [],
    activityData: days,
  };
}

const CustomTooltipContent = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-[#1C1C1C] px-3 py-2.5 text-xs shadow-xl">
      <p className="mb-1.5 font-medium text-muted-foreground">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize text-foreground/80">{p.name}:</span>
          <span className="font-semibold text-foreground tabular-nums">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const res = await fetch("/api/admin/stats");
      if (!res.ok) return mockStats();
      return res.json();
    },
    staleTime: 30_000,
  });

  const s = stats ?? mockStats();

  return (
    <div className="space-y-8">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold font-display tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {format(new Date(), "EEEE, MMMM d, yyyy")}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard
          title="Unread Messages"
          value={isLoading ? "—" : s.messages.unread}
          description={`${s.messages.total} total`}
          icon={MessageSquare}
          accent="blue"
        />
        <StatsCard
          title="Pending Bookings"
          value={isLoading ? "—" : s.bookings.pending}
          description={`${s.bookings.total} total`}
          icon={Calendar}
          accent="gold"
        />
        <StatsCard
          title="Published Posts"
          value={isLoading ? "—" : s.blog.published}
          description={`${s.blog.total} total`}
          icon={FileText}
          accent="emerald"
        />
        <StatsCard
          title="Active Services"
          value={isLoading ? "—" : s.services.total}
          icon={Briefcase}
          accent="purple"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Activity chart */}
        <div className="lg:col-span-2 rounded-xl border border-white/6 bg-[#111111] p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-sm">Activity Overview</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Messages & bookings — last 14 days</p>
            </div>
            <TrendingUp size={16} className="text-muted-foreground" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={s.activityData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMessages" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "#A1A1AA" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#A1A1AA" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltipContent />} />
              <Area
                type="monotone"
                dataKey="messages"
                stroke="#D4AF37"
                strokeWidth={1.5}
                fill="url(#colorMessages)"
              />
              <Area
                type="monotone"
                dataKey="bookings"
                stroke="#3B82F6"
                strokeWidth={1.5}
                fill="url(#colorBookings)"
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-gold" />
              Messages
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-blue-500" />
              Bookings
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="rounded-xl border border-white/6 bg-[#111111] p-5">
          <h2 className="font-semibold text-sm mb-5">Quick Stats</h2>
          <div className="space-y-4">
            {[
              { icon: MessageSquare, label: "Total Messages", value: s.messages.total, color: "text-blue-400" },
              { icon: Calendar, label: "Total Bookings", value: s.bookings.total, color: "text-gold" },
              { icon: CheckCircle, label: "Confirmed Bookings", value: s.bookings.total - s.bookings.pending, color: "text-emerald-400" },
              { icon: AlertCircle, label: "Pending Review", value: s.bookings.pending, color: "text-amber-400" },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div className={cn("shrink-0", color)}>
                  <Icon size={14} />
                </div>
                <span className="flex-1 text-xs text-muted-foreground">{label}</span>
                <span className="text-sm font-semibold tabular-nums">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/6">
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Content</h3>
            <div className="space-y-3">
              {[
                { label: "Published Blog Posts", value: `${s.blog.published} / ${s.blog.total}` },
                { label: "Draft Posts", value: s.blog.total - s.blog.published },
                { label: "Services", value: s.services.total },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <span className="text-sm font-semibold tabular-nums">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Recent messages */}
        <div className="rounded-xl border border-white/6 bg-[#111111] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-sm">Recent Messages</h2>
            <a href="/admin/messages" className="text-xs text-gold hover:text-gold-light transition-colors">
              View all →
            </a>
          </div>
          {s.recentMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <MessageSquare size={24} className="text-muted-foreground/30 mb-2" />
              <p className="text-xs text-muted-foreground">No messages yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {s.recentMessages.slice(0, 5).map((msg) => (
                <div key={msg.id} className="flex items-start gap-3 rounded-lg p-2.5 hover:bg-white/3 transition-colors">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs font-semibold uppercase text-muted-foreground">
                    {msg.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium truncate">{msg.name}</p>
                      <StatusBadge status={msg.status} />
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{msg.subject}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent bookings */}
        <div className="rounded-xl border border-white/6 bg-[#111111] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-sm">Recent Bookings</h2>
            <a href="/admin/bookings" className="text-xs text-gold hover:text-gold-light transition-colors">
              View all →
            </a>
          </div>
          {s.recentBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Calendar size={24} className="text-muted-foreground/30 mb-2" />
              <p className="text-xs text-muted-foreground">No bookings yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {s.recentBookings.slice(0, 5).map((bk) => (
                <div key={bk.id} className="flex items-start gap-3 rounded-lg p-2.5 hover:bg-white/3 transition-colors">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs font-semibold uppercase text-muted-foreground">
                    {bk.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium truncate">{bk.name}</p>
                      <StatusBadge status={bk.status} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      <Clock size={10} className="inline mr-1" />
                      {bk.date} · {bk.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Workspace */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AiQuickAskWidget />
        <AiToolsWidget />
      </div>
    </div>
  );
}

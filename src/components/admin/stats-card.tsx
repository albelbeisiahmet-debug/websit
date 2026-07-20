import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label?: string;
    direction?: "up" | "down" | "neutral";
  };
  accent?: "gold" | "emerald" | "blue" | "red" | "purple";
}

const accentMap = {
  gold: {
    icon: "text-gold bg-gold/10 border-gold/20",
    trend: "text-gold",
  },
  emerald: {
    icon: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    trend: "text-emerald-400",
  },
  blue: {
    icon: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    trend: "text-blue-400",
  },
  red: {
    icon: "text-red-400 bg-red-500/10 border-red-500/20",
    trend: "text-red-400",
  },
  purple: {
    icon: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    trend: "text-purple-400",
  },
};

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  accent = "gold",
}: StatsCardProps) {
  const colors = accentMap[accent];
  const isUp = trend?.direction === "up" || (trend && trend.value > 0);
  const isDown = trend?.direction === "down" || (trend && trend.value < 0);

  return (
    <div className="rounded-xl border border-white/6 bg-[#111111] p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg border",
            colors.icon
          )}
        >
          <Icon size={15} />
        </div>
      </div>

      <div>
        <div className="text-3xl font-bold font-display text-foreground tabular-nums">
          {value}
        </div>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>

      {trend && (
        <div className="flex items-center gap-1.5">
          {isUp && <TrendingUp size={12} className="text-emerald-400" />}
          {isDown && <TrendingDown size={12} className="text-red-400" />}
          <span
            className={cn(
              "text-xs font-medium",
              isUp && "text-emerald-400",
              isDown && "text-red-400",
              !isUp && !isDown && "text-muted-foreground"
            )}
          >
            {trend.value > 0 ? "+" : ""}
            {trend.value}%
          </span>
          {trend.label && (
            <span className="text-xs text-muted-foreground">{trend.label}</span>
          )}
        </div>
      )}
    </div>
  );
}

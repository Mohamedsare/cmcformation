import Link from "next/link";
import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { Sparkline } from "./sparkline";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: number;
  icon: LucideIcon;
  accent?: "blue" | "orange" | "green" | "purple";
  sparkline?: number[];
  href?: string;
}

const accents = {
  blue: { bar: "from-[#1E3A5F] to-[#2d5a87]", spark: "#1E3A5F" },
  orange: { bar: "from-[#F97316] to-[#ea580c]", spark: "#F97316" },
  green: { bar: "from-[#16A34A] to-[#15803d]", spark: "#16A34A" },
  purple: { bar: "from-violet-600 to-violet-800", spark: "#7c3aed" },
};

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon: Icon,
  accent = "blue",
  sparkline,
  href,
}: StatCardProps) {
  const positive = trend !== undefined && trend >= 0;
  const colors = accents[accent];

  const content = (
    <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all hover:border-gray-300 hover:shadow-md">
      <div className={cn("h-1 bg-gradient-to-r", colors.bar)} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
              {title}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              {value}
            </p>
            {subtitle && (
              <p className="mt-1 text-xs text-[#6B7280]">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
                colors.bar
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
            {sparkline && <Sparkline data={sparkline} color={colors.spark} />}
          </div>
        </div>
        {trend !== undefined && (
          <div className="mt-3 flex items-center gap-1.5 text-sm">
            {positive ? (
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500" />
            )}
            <span className={cn("font-semibold", positive ? "text-emerald-600" : "text-red-500")}>
              {positive ? "+" : ""}
              {trend}%
            </span>
            <span className="text-[#6B7280]">vs mois dernier</span>
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-2xl">
        {content}
      </Link>
    );
  }

  return content;
}

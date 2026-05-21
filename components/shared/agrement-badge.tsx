import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface AgrementBadgeProps {
  className?: string;
  variant?: "light" | "dark";
}

export function AgrementBadge({ className, variant = "light" }: AgrementBadgeProps) {
  const isDark = variant === "dark";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm",
        isDark
          ? "border-white/20 bg-white/10 text-white"
          : "border-[#1E3A5F]/15 bg-white text-[#1E3A5F]",
        className
      )}
    >
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
          isDark ? "bg-[#F97316]/20" : "bg-[#1E3A5F]/10"
        )}
      >
        <ShieldCheck className={cn("h-6 w-6", isDark ? "text-[#F97316]" : "text-[#1E3A5F]")} />
      </div>
      <div>
        <p className={cn("text-xs font-semibold uppercase tracking-wider", isDark ? "text-white/70" : "text-[#6B7280]")}>
          Centre agréé
        </p>
        <p className="font-bold">{siteConfig.agrement}</p>
      </div>
    </div>
  );
}

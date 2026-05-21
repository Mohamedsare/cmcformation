import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";

interface PageInsightProps {
  title: string;
  items: { label: string; value: string; href?: string }[];
  tip?: string;
}

export function PageInsights({ title, items, tip }: PageInsightProps) {
  return (
    <div className="rounded-2xl border border-[#1E3A5F]/15 bg-gradient-to-br from-[#1E3A5F]/5 to-transparent p-4">
      <div className="flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-[#F97316]" />
        <h3 className="font-display text-sm font-bold text-[#111827]">{title}</h3>
      </div>
      {tip && <p className="mt-1 text-xs text-[#6B7280]">{tip}</p>}
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? (
              <Link
                href={item.href}
                className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2.5 text-sm shadow-sm transition-colors hover:bg-white"
              >
                <span className="text-[#6B7280]">{item.label}</span>
                <span className="flex items-center gap-1 font-semibold text-[#111827]">
                  {item.value}
                  <ArrowRight className="h-3.5 w-3.5 text-[#F97316]" />
                </span>
              </Link>
            ) : (
              <div className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2.5 text-sm shadow-sm">
                <span className="text-[#6B7280]">{item.label}</span>
                <span className="font-semibold text-[#111827]">{item.value}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

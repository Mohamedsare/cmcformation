"use client";

import { formatFCFA } from "@/lib/utils";

interface BarChartProps {
  data: { label: string; value: number }[];
  title: string;
  formatValue?: (n: number) => string;
}

export function SimpleBarChart({ data, title, formatValue }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const fmt = formatValue ?? ((n: number) => String(n));

  return (
    <div className="dash-density-card rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-sm">
      <h3 className="text-sm font-display font-bold text-[#111827]">{title}</h3>
      <div className="mt-4 flex items-end justify-between gap-1.5 sm:gap-2">
        {data.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-24 w-full items-end justify-center sm:h-28">
              <div
                className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-[#1E3A5F] to-[#3b6ea8] transition-all hover:from-[#F97316] hover:to-[#fb923c]"
                style={{ height: `${(item.value / max) * 100}%`, minHeight: item.value > 0 ? "8px" : 0 }}
                title={fmt(item.value)}
              />
            </div>
            <span className="text-[10px] font-medium text-[#6B7280] sm:text-xs">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DomainChart({
  data,
  title,
}: {
  data: { domain: string; count: number }[];
  title: string;
}) {
  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="dash-density-card rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-sm">
      <h3 className="text-sm font-display font-bold text-[#111827]">{title}</h3>
      <div className="mt-3 space-y-2">
        {data.map((item) => (
          <div key={item.domain}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-[#111827]">{item.domain}</span>
              <span className="text-[#6B7280]">{item.count}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1E3A5F] to-[#F97316]"
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RevenueChart({
  data,
  title,
}: {
  data: { month: string; amount: number }[];
  title: string;
}) {
  return (
    <SimpleBarChart
      title={title}
      data={data.map((d) => ({ label: d.month, value: d.amount }))}
      formatValue={(n) => formatFCFA(n)}
    />
  );
}

export function WeeklyTrendChart({
  data,
  title,
}: {
  data: { day: string; count: number }[];
  title: string;
}) {
  const max = Math.max(...data.map((d) => d.count), 1);
  const total = data.reduce((s, d) => s + d.count, 0);

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-[#111827]">{title}</h3>
          <p className="text-xs text-[#6B7280]">
            Total semaine : <span className="font-semibold text-[#111827]">{total}</span>
          </p>
        </div>
      </div>
      <div className="mt-6 flex items-end justify-between gap-1 sm:gap-2">
        {data.map((item) => (
          <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[10px] font-bold text-[#1E3A5F]">{item.count}</span>
            <div className="flex h-28 w-full items-end justify-center sm:h-32">
              <div
                className="w-full max-w-[32px] rounded-t-md bg-gradient-to-t from-[#F97316] to-[#fdba74]"
                style={{
                  height: `${(item.count / max) * 100}%`,
                  minHeight: item.count > 0 ? "6px" : 0,
                }}
              />
            </div>
            <span className="text-[10px] font-medium text-[#6B7280]">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CityDistributionChart({
  data,
  title,
}: {
  data: { city: string; count: number; share: number }[];
  title: string;
}) {
  return (
    <div className="dash-density-card rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-sm">
      <h3 className="text-sm font-display font-bold text-[#111827]">{title}</h3>
      <p className="text-xs text-[#6B7280]">Origine géographique des demandes</p>
      <div className="mt-4 space-y-3">
        {data.map((item) => (
          <div key={item.city}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-[#111827]">{item.city}</span>
              <span className="text-[#6B7280]">
                {item.count} · {item.share}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#1E3A5F]"
                style={{ width: `${item.share}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

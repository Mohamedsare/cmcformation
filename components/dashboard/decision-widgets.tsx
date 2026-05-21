"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Lightbulb,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatFCFA } from "@/lib/utils";
import type {
  businessHealth,
  decisionInsights,
  formationPerformance,
  paymentAging,
  strategicObjectives,
  upcomingDeadlines,
  conversionFunnel,
} from "@/data/admin/mock-data";

type Insight = (typeof decisionInsights)[number];
type Objective = (typeof strategicObjectives)[number];
type Health = typeof businessHealth;
type Funnel = (typeof conversionFunnel)[number];
type Aging = (typeof paymentAging)[number];
type Formation = (typeof formationPerformance)[number];
type Deadline = (typeof upcomingDeadlines)[number];

const insightStyles = {
  urgent: "border-red-200 bg-red-50/80",
  revenue: "border-amber-200 bg-amber-50/80",
  growth: "border-emerald-200 bg-emerald-50/80",
  opportunity: "border-blue-200 bg-blue-50/80",
};

const insightIcons = {
  urgent: AlertTriangle,
  revenue: TrendingDown,
  growth: TrendingUp,
  opportunity: Lightbulb,
};

export function DecisionInsights({ items }: { items: Insight[] }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827]">
            Insights & décisions
          </h2>
          <p className="text-sm text-[#6B7280]">
            Recommandations prioritaires basées sur vos indicateurs
          </p>
        </div>
        <span className="rounded-full bg-[#F97316]/10 px-3 py-1 text-xs font-bold text-[#F97316]">
          {items.length} actions
        </span>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {items.map((item) => {
          const Icon = insightIcons[item.type];
          return (
            <div
              key={item.id}
              className={cn(
                "flex flex-col rounded-2xl border p-4 transition-shadow hover:shadow-md sm:flex-row sm:items-start sm:gap-4",
                insightStyles[item.type]
              )}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                <Icon className="h-5 w-5 text-[#1E3A5F]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-semibold text-[#111827]">{item.title}</h3>
                  <span className="rounded-lg bg-white/80 px-2 py-0.5 text-xs font-bold text-[#1E3A5F]">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#4B5563]">{item.description}</p>
                <Link
                  href={item.href}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#1E3A5F] hover:text-[#F97316]"
                >
                  {item.action}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HealthScorePanel({ health }: { health: Health }) {
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (health.score / 100) * circumference;

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <h3 className="font-display font-bold text-[#111827]">Santé de l&apos;activité</h3>
      <p className="text-xs text-[#6B7280]">Score composite multi-critères</p>
      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div className="relative h-28 w-28 shrink-0">
          <svg className="-rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="8" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#healthGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
            <defs>
              <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E3A5F" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-bold text-[#111827]">
              {health.score}
            </span>
            <span className="text-[10px] font-medium text-[#6B7280]">/ 100</span>
          </div>
        </div>
        <div className="w-full flex-1 space-y-2">
          <p className="text-center text-sm font-semibold text-emerald-600 sm:text-left">
            {health.label}
          </p>
          {health.factors.map((f) => (
            <div key={f.name}>
              <div className="mb-0.5 flex justify-between text-xs">
                <span className="text-[#4B5563]">{f.name}</span>
                <span className="font-semibold text-[#111827]">{f.score}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={cn(
                    "h-full rounded-full",
                    f.status === "good"
                      ? "bg-emerald-500"
                      : f.status === "warning"
                        ? "bg-amber-500"
                        : "bg-red-500"
                  )}
                  style={{ width: `${f.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ObjectivesPanel({ objectives }: { objectives: Objective[] }) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <Target className="h-5 w-5 text-[#F97316]" />
        <h3 className="font-display font-bold text-[#111827]">Objectifs stratégiques</h3>
      </div>
      <p className="mt-0.5 text-xs text-[#6B7280]">Suivi vs cibles — mai / Q2 2026</p>
      <ul className="mt-4 space-y-4">
        {objectives.map((obj) => {
          const pct =
            obj.unit === "FCFA"
              ? Math.round((obj.current / obj.target) * 100)
              : Math.round((obj.current / obj.target) * 100);
          const displayCurrent =
            obj.unit === "FCFA" ? formatFCFA(obj.current) : `${obj.current}`;
          const displayTarget =
            obj.unit === "FCFA" ? formatFCFA(obj.target) : `${obj.target} ${obj.unit}`;
          return (
            <li key={obj.id}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#111827]">{obj.title}</p>
                  <p className="text-[10px] text-[#6B7280]">Échéance : {obj.deadline}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                    obj.priority === "high"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-800"
                  )}
                >
                  {obj.priority === "high" ? "Priorité" : "Moyen"}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-[#6B7280]">
                <span>
                  {displayCurrent} / {displayTarget}
                </span>
                <span className="font-bold text-[#111827]">{pct}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-[#F97316]" : "bg-amber-500"
                  )}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ConversionFunnelChart({ data }: { data: Funnel[] }) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <h3 className="font-display font-bold text-[#111827]">Entonnoir de conversion</h3>
      <p className="text-xs text-[#6B7280]">Du trafic site au paiement — repérer les pertes</p>
      <div className="mt-5 space-y-2">
        {data.map((stage, i) => {
          const widthPct = (stage.count / data[0].count) * 100;
          return (
            <div key={stage.stage}>
              <div className="mb-1 flex flex-wrap items-center justify-between gap-1 text-sm">
                <span className="font-medium text-[#111827]">{stage.stage}</span>
                <span className="text-[#6B7280]">
                  {stage.count.toLocaleString("fr-FR")}
                  {i > 0 && (
                    <span className="ml-1 font-semibold text-[#1E3A5F]">
                      ({stage.rate}%)
                    </span>
                  )}
                </span>
              </div>
              <div
                className="mx-auto h-9 overflow-hidden rounded-lg bg-gradient-to-r from-[#1E3A5F] to-[#3b6ea8] transition-all"
                style={{ width: `${Math.max(widthPct, 12)}%` }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PaymentAgingChart({ data }: { data: Aging[] }) {
  const total = data.reduce((s, d) => s + d.amount, 0);
  const severityColors = {
    ok: "bg-emerald-500",
    warning: "bg-amber-500",
    critical: "bg-red-500",
  };

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <h3 className="font-display font-bold text-[#111827]">Vieillissement des impayés</h3>
      <p className="text-xs text-[#6B7280]">
        Total : <span className="font-semibold text-[#111827]">{formatFCFA(total)}</span>
      </p>
      <div className="mt-4 space-y-3">
        {data.map((row) => (
          <div key={row.bucket}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium">{row.bucket}</span>
              <span className="text-[#6B7280]">
                {row.count} dossiers · {formatFCFA(row.amount)}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
              <div
                className={cn("h-full rounded-full", severityColors[row.severity])}
                style={{ width: `${(row.amount / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormationLeaderboard({ data }: { data: Formation[] }) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <h3 className="font-display font-bold text-[#111827]">
        Performance par formation
      </h3>
      <p className="text-xs text-[#6B7280]">
        Classement par demande et revenus — aide au planning
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-xs font-semibold uppercase text-[#6B7280]">
              <th className="pb-2 pr-3">Formation</th>
              <th className="pb-2 pr-3">Inscr.</th>
              <th className="pb-2 pr-3">Remplissage</th>
              <th className="pb-2 pr-3">Revenus</th>
              <th className="pb-2">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((f, i) => (
              <tr key={f.name} className="hover:bg-[#F9FAFB]/80">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1E3A5F]/10 text-xs font-bold text-[#1E3A5F]">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-[#111827]">{f.name}</p>
                      <p className="text-[10px] text-[#6B7280]">{f.domain}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-3">
                  {f.inscriptions}/{f.capacity}
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          f.fillRate >= 70 ? "bg-emerald-500" : "bg-amber-500"
                        )}
                        style={{ width: `${f.fillRate}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium">{f.fillRate}%</span>
                  </div>
                </td>
                <td className="py-3 pr-3 font-medium">{formatFCFA(f.revenue)}</td>
                <td className="py-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 font-semibold",
                      f.trend >= 0 ? "text-emerald-600" : "text-red-500"
                    )}
                  >
                    {f.trend >= 0 ? (
                      <TrendingUp className="h-3.5 w-3.5" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5" />
                    )}
                    {f.trend > 0 ? "+" : ""}
                    {f.trend}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const deadlineHrefs: Record<Deadline["type"], string> = {
  payment: "/dashboard/paiements",
  session: "/dashboard/formations",
  admin: "/dashboard/parametres",
  inscription: "/dashboard/inscriptions",
};

export function UpcomingDeadlinesPanel({ items }: { items: Deadline[] }) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <Calendar className="h-5 w-5 text-[#1E3A5F]" />
        <h3 className="font-display font-bold text-[#111827]">Échéances à venir</h3>
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((d) => (
          <li key={d.id}>
            <Link
              href={deadlineHrefs[d.type]}
              className={cn(
                "flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors hover:shadow-sm",
                d.urgent ? "border-red-100 bg-red-50/50 hover:bg-red-50" : "border-gray-100 bg-[#F9FAFB] hover:bg-white"
              )}
            >
              {d.urgent ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#111827]">{d.label}</p>
                <p className="text-xs text-[#6B7280]">
                  {new Date(d.date).toLocaleDateString("fr-FR", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#6B7280]" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PeriodComparisonBanner({
  label,
  vsLabel,
  metrics,
}: {
  label: string;
  vsLabel: string;
  metrics: { name: string; current: string; delta: number }[];
}) {
  return (
    <div className="rounded-2xl border border-[#1E3A5F]/20 bg-gradient-to-r from-[#1E3A5F]/5 to-[#F97316]/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
        Comparatif période — {label} vs {vsLabel}
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.name} className="rounded-xl bg-white/80 px-4 py-3 shadow-sm">
            <p className="text-xs text-[#6B7280]">{m.name}</p>
            <p className="font-display text-xl font-bold text-[#111827]">{m.current}</p>
            <p
              className={cn(
                "text-sm font-semibold",
                m.delta >= 0 ? "text-emerald-600" : "text-red-500"
              )}
            >
              {m.delta >= 0 ? "+" : ""}
              {m.delta}% vs période préc.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RevenueForecastCard({
  projected,
  confidence,
  gapToTarget,
  target,
}: {
  projected: number;
  confidence: number;
  gapToTarget: number;
  target: number;
}) {
  const onTrack = projected >= target * 0.9;

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <h3 className="font-display font-bold text-[#111827]">Prévision fin de mois</h3>
      <p className="text-xs text-[#6B7280]">Projection basée sur tendance actuelle</p>
      <p className="mt-3 font-display text-2xl font-bold text-[#111827]">
        {formatFCFA(projected)}
      </p>
      <div className="mt-2 flex flex-wrap gap-3 text-sm">
        <span className="rounded-lg bg-emerald-50 px-2 py-1 font-medium text-emerald-700">
          Confiance {confidence}%
        </span>
        <span
          className={cn(
            "rounded-lg px-2 py-1 font-medium",
            onTrack ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
          )}
        >
          {onTrack ? "Sur la trajectoire" : `Écart cible : ${formatFCFA(gapToTarget)}`}
        </span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1E3A5F] to-[#F97316]"
          style={{ width: `${Math.min((projected / target) * 100, 100)}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-[#6B7280]">
        Objectif : {formatFCFA(target)}
      </p>
    </div>
  );
}

export function PipelineStatusChart({
  data,
}: {
  data: { label: string; count: number; color: string }[];
}) {
  const total = data.reduce((s, d) => s + d.count, 0);

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
      <h3 className="font-display font-bold text-[#111827]">Pipeline inscriptions</h3>
      <p className="text-xs text-[#6B7280]">{total} dossiers actifs</p>
      <div className="mt-4 flex h-4 overflow-hidden rounded-full">
        {data.map((d) => (
          <div
            key={d.label}
            style={{
              width: `${(d.count / total) * 100}%`,
              backgroundColor: d.color,
            }}
            title={`${d.label}: ${d.count}`}
          />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: d.color }}
            />
            <span className="text-[#6B7280]">{d.label}</span>
            <span className="font-bold text-[#111827]">{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

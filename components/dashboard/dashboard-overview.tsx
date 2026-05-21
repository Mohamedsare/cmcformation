"use client";

import { useState } from "react";
import Link from "next/link";
import { InscriptionDetailSheet } from "./inscription-detail-sheet";
import { useToast } from "./toast";
import { downloadCsv } from "@/lib/dashboard/export";
import { cn } from "@/lib/utils";
import type { AdminInscription } from "@/data/admin/mock-data";
import {
  AlertCircle,
  BarChart3,
  ClipboardList,
  Clock,
  GraduationCap,
  MessageSquare,
  Percent,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { DashboardToolbar } from "./dashboard-toolbar";
import { StatCard } from "./stat-card";
import { RevenueChart, DomainChart, WeeklyTrendChart, CityDistributionChart } from "./charts";
import { QuickActions } from "./quick-actions";
import {
  DecisionInsights,
  HealthScorePanel,
  ObjectivesPanel,
  ConversionFunnelChart,
  PaymentAgingChart,
  FormationLeaderboard,
  UpcomingDeadlinesPanel,
  PeriodComparisonBanner,
  RevenueForecastCard,
  PipelineStatusChart,
} from "./decision-widgets";
import { InscriptionStatusBadge } from "./status-badge";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  dashboardTableClass,
  formationColumnClass,
  formationNameCellClass,
  Th,
  Td,
} from "./data-table";
import { Button } from "@/components/ui/button";
import {
  dashboardStats,
  inscriptions,
  recentActivity,
  revenueByMonth,
  inscriptionsByDomain,
  decisionInsights,
  businessHealth,
  strategicObjectives,
  conversionFunnel,
  paymentAging,
  formationPerformance,
  upcomingDeadlines,
  periodComparison,
  revenueForecast,
  pipelineSummary,
  weeklyInscriptions,
  inscriptionsByCity,
  kpiSparklines,
} from "@/data/admin/mock-data";
import { formatFCFA } from "@/lib/utils";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";

export function DashboardOverview() {
  const { toast } = useToast();
  const [period, setPeriod] = useState("30j");
  const [lastUpdated, setLastUpdated] = useState("À l'instant");
  const [detail, setDetail] = useState<AdminInscription | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const {
    page: inscriptionsPage,
    setPage: setInscriptionsPage,
    pageItems: inscriptionsPageItems,
    totalPages: inscriptionsTotalPages,
    totalItems: inscriptionsTotalItems,
    rangeStart: inscriptionsRangeStart,
    rangeEnd: inscriptionsRangeEnd,
  } = useDashboardPagination(inscriptions);

  function handleRefresh() {
    setLastUpdated(
      new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    );
  }

  function handleExport() {
    downloadCsv(
      "tableau-de-bord-cmc.csv",
      ["Section", "Valeur"],
      [
        ["Période", period],
        ["Inscriptions", dashboardStats.inscriptionsMonth],
        ["Revenus", dashboardStats.revenusMois],
        ["Conversion", `${dashboardStats.tauxConversion}%`],
      ]
    );
    toast({ title: "Export téléchargé" });
  }

  return (
    <div className="space-y-6">
      <DashboardToolbar
        period={period}
        onPeriodChange={setPeriod}
        lastUpdated={lastUpdated}
        onRefresh={handleRefresh}
        onExport={handleExport}
      />

      <PeriodComparisonBanner
        label={periodComparison.label}
        vsLabel={periodComparison.vsLabel}
        metrics={[
          {
            name: "Inscriptions",
            current: String(periodComparison.inscriptions.current),
            delta: periodComparison.inscriptions.delta,
          },
          {
            name: "Revenus",
            current: formatFCFA(periodComparison.revenus.current),
            delta: periodComparison.revenus.delta,
          },
          {
            name: "Conversion",
            current: `${periodComparison.conversion.current}%`,
            delta: periodComparison.conversion.delta,
          },
        ]}
      />

      {/* Alertes actionnables */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Link
          href="/dashboard/inscriptions"
          className="group flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 transition-all hover:border-amber-300 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100">
            <AlertCircle className="h-6 w-6 text-amber-600" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-amber-900">
              {dashboardStats.demandesEnAttente} demandes
            </p>
            <p className="text-xs text-amber-700">Traiter aujourd&apos;hui</p>
          </div>
          <span className="ml-auto text-xs font-bold text-amber-600 opacity-0 transition-opacity group-hover:opacity-100">
            →
          </span>
        </Link>
        <Link
          href="/dashboard/paiements"
          className="group flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 transition-all hover:border-red-300 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100">
            <Wallet className="h-6 w-6 text-red-600" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-red-900">
              {dashboardStats.paiementsRetard} retards
            </p>
            <p className="text-xs text-red-700">{formatFCFA(dashboardStats.impayesTotal)}</p>
          </div>
        </Link>
        <Link
          href="/dashboard/messages"
          className="group flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 transition-all hover:border-blue-300 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
            <MessageSquare className="h-6 w-6 text-blue-600" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-blue-900">
              {dashboardStats.messagesNonLus} messages
            </p>
            <p className="text-xs text-blue-700">Prospects à convertir</p>
          </div>
        </Link>
        <Link
          href="/dashboard/inscriptions"
          className="group flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 transition-all hover:border-emerald-300 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
            <Zap className="h-6 w-6 text-emerald-600" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-emerald-900">
              {dashboardStats.prospectsChauds} prospects chauds
            </p>
            <p className="text-xs text-emerald-700">+{dashboardStats.prospectsTrend}% ce mois</p>
          </div>
        </Link>
      </div>

      <DecisionInsights items={decisionInsights} />

      {/* KPIs étendus */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Inscriptions (mois)"
          value={String(dashboardStats.inscriptionsMonth)}
          subtitle="Objectif : 60"
          trend={dashboardStats.inscriptionsTrend}
          icon={ClipboardList}
          accent="blue"
          sparkline={kpiSparklines.inscriptions}
          href="/dashboard/inscriptions"
        />
        <StatCard
          title="Apprenants actifs"
          value={String(dashboardStats.apprenantsActifs)}
          subtitle="Taux rétention 94%"
          trend={dashboardStats.apprenantsTrend}
          icon={Users}
          accent="green"
          sparkline={kpiSparklines.apprenants}
          href="/dashboard/apprenants"
        />
        <StatCard
          title="Revenus du mois"
          value={formatFCFA(dashboardStats.revenusMois)}
          subtitle="83% de l'objectif"
          trend={dashboardStats.revenusTrend}
          icon={Wallet}
          accent="orange"
          sparkline={kpiSparklines.revenus}
          href="/dashboard/paiements"
        />
        <StatCard
          title="Taux conversion"
          value={`${dashboardStats.tauxConversion}%`}
          subtitle="Cible : 75%"
          trend={dashboardStats.conversionTrend}
          icon={TrendingUp}
          accent="purple"
          sparkline={kpiSparklines.conversion}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Remplissage sessions"
          value={`${dashboardStats.tauxRemplissage}%`}
          trend={dashboardStats.remplissageTrend}
          icon={BarChart3}
          accent="blue"
        />
        <StatCard
          title="Délai réponse moyen"
          value={`${dashboardStats.delaiMoyenReponse} j`}
          subtitle="Objectif < 2j"
          trend={dashboardStats.delaiTrend}
          icon={Clock}
          accent="green"
        />
        <StatCard
          title="Satisfaction"
          value={`${dashboardStats.satisfaction}/5`}
          trend={dashboardStats.satisfactionTrend}
          icon={Target}
          accent="orange"
        />
        <StatCard
          title="Impayés cumulés"
          value={formatFCFA(dashboardStats.impayesTotal)}
          trend={dashboardStats.impayesTrend}
          icon={Percent}
          accent="purple"
          href="/dashboard/paiements"
        />
      </div>

      {/* Santé + objectifs + prévision */}
      <div className="grid gap-6 lg:grid-cols-3">
        <HealthScorePanel health={businessHealth} />
        <ObjectivesPanel objectives={strategicObjectives} />
        <RevenueForecastCard
          projected={revenueForecast.projected}
          confidence={revenueForecast.confidence}
          gapToTarget={revenueForecast.gapToTarget}
          target={15000000}
        />
      </div>

      {/* Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={revenueByMonth} title="Revenus mensuels (FCFA)" />
        <WeeklyTrendChart data={weeklyInscriptions} title="Inscriptions cette semaine" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DomainChart data={inscriptionsByDomain} title="Demandes par domaine" />
        </div>
        <PipelineStatusChart
          data={pipelineSummary.map((p) => ({
            label: p.label,
            count: p.count,
            color: p.color,
          }))}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ConversionFunnelChart data={conversionFunnel} />
        <PaymentAgingChart data={paymentAging} />
      </div>

      <CityDistributionChart
        data={inscriptionsByCity}
        title="Répartition géographique"
      />

      <FormationLeaderboard data={formationPerformance} />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Dernières demandes</h2>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/inscriptions">Voir tout</Link>
            </Button>
          </div>
          <DataTable>
            <table className={dashboardTableClass}>
              <DataTableHeader>
                <Th>Réf.</Th>
                <Th>Candidat</Th>
                <Th>Formation</Th>
                <Th>Statut</Th>
                <Th>Date</Th>
                <Th className="text-right">Action</Th>
              </DataTableHeader>
              <DataTableBody>
                {inscriptionsPageItems.map((ins) => (
                  <tr key={ins.id} className="hover:bg-[#F9FAFB]/80">
                    <Td className="font-mono text-xs text-[#6B7280]">{ins.id}</Td>
                    <Td>
                      <p className="font-medium">{ins.name}</p>
                      <p className="text-xs text-[#6B7280]">{ins.city}</p>
                    </Td>
                    <Td className={formationColumnClass}>
                      <span className={formationNameCellClass} title={ins.formation}>
                        {ins.formation}
                      </span>
                    </Td>
                    <Td>
                      <InscriptionStatusBadge status={ins.status} />
                    </Td>
                    <Td className="text-[#6B7280]">{ins.date}</Td>
                    <Td className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[#1E3A5F]"
                        onClick={() => {
                          setDetail(ins);
                          setSheetOpen(true);
                        }}
                      >
                        Traiter
                      </Button>
                    </Td>
                  </tr>
                ))}
              </DataTableBody>
            </table>
          </DataTable>
          <DashboardPagination
            currentPage={inscriptionsPage}
            totalPages={inscriptionsTotalPages}
            totalItems={inscriptionsTotalItems}
            rangeStart={inscriptionsRangeStart}
            rangeEnd={inscriptionsRangeEnd}
            onPageChange={setInscriptionsPage}
            itemLabel="demandes"
            className="px-4 pb-4"
          />
        </div>

        <div className="space-y-6">
          <UpcomingDeadlinesPanel items={upcomingDeadlines} />
          <QuickActions />
          <div>
            <h2 className="mb-4 font-display text-lg font-bold">Activité récente</h2>
            <div className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm">
              <ul className="max-h-[280px] space-y-3 overflow-y-auto">
                {recentActivity.map((act) => {
                  const href =
                    act.type === "payment"
                      ? "/dashboard/paiements"
                      : act.type === "inscription"
                        ? "/dashboard/inscriptions"
                        : act.type === "message"
                          ? "/dashboard/messages"
                          : "/dashboard/apprenants";
                  return (
                  <li key={act.id}>
                    <Link
                      href={href}
                      className="flex gap-3 rounded-lg border-b border-gray-100 pb-3 transition-colors last:border-0 last:pb-0 hover:bg-[#F9FAFB] -mx-1 px-1"
                    >
                    <div
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        act.type === "payment"
                          ? "bg-emerald-500"
                          : act.type === "inscription"
                            ? "bg-blue-500"
                            : act.type === "message"
                              ? "bg-amber-500"
                              : "bg-[#F97316]"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#111827]">{act.text}</p>
                      <p className="text-xs text-[#6B7280]">{act.time}</p>
                    </div>
                    </Link>
                  </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#1E3A5F] to-[#F97316] p-5 text-white">
            <GraduationCap className="h-8 w-8 text-white/80" />
            <p className="mt-3 font-display text-lg font-bold">
              {dashboardStats.formationsActives} formations actives
            </p>
            <p className="mt-1 text-sm text-white/80">
              Optimisez capacités et tarifs selon la demande.
            </p>
            <Button
              size="sm"
              className="mt-4 bg-white text-[#1E3A5F] hover:bg-white/90"
              asChild
            >
              <Link href="/dashboard/formations">Analyser les filières</Link>
            </Button>
          </div>
        </div>
      </div>

      <InscriptionDetailSheet
        inscription={detail}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  );
}

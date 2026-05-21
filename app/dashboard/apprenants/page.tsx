"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Download,
  Eye,
  Phone,
  Search,
  UserPlus,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/shell";
import { RecordPaymentTrigger } from "@/components/dashboard/record-payment-dialog";
import { RegisterApprenantTrigger } from "@/components/dashboard/register-apprenant-dialog";
import { IssueCertificateTrigger } from "@/components/dashboard/issue-certificate-dialog";
import { ApprenantDetailSheet } from "@/components/dashboard/apprenant-detail-sheet";
import { PageInsights } from "@/components/dashboard/page-insights";
import { StatCard } from "@/components/dashboard/stat-card";
import { PaymentStatusBadge } from "@/components/dashboard/status-badge";
import { useToast } from "@/components/dashboard/toast";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  dashboardTableClass,
  formationColumnClass,
  formationNameCellClass,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  apprenants as initialApprenants,
  dashboardStats,
  type AdminApprenant,
  type PaymentStatus,
} from "@/data/admin/mock-data";
import { downloadCsv, toTelHref } from "@/lib/dashboard/export";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";
import { Can } from "@/components/dashboard/can";
import { cn } from "@/lib/utils";

const PAYMENT_FILTERS: (PaymentStatus | "tous")[] = [
  "tous",
  "paye",
  "partiel",
  "en_attente",
  "retard",
];

const PAYMENT_FILTER_LABELS: Record<PaymentStatus | "tous", string> = {
  tous: "Tous",
  paye: "Payé",
  partiel: "Partiel",
  en_attente: "En attente",
  retard: "En retard",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ApprenantsPage() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [items, setItems] = useState(initialApprenants);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | "tous">("tous");
  const [detail, setDetail] = useState<AdminApprenant | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      const found = items.find(
        (a) => a.id === q || a.name.toLowerCase().includes(q.toLowerCase())
      );
      if (found) {
        setDetail(found);
        setSheetOpen(true);
      } else {
        setSearch(q);
      }
    }
  }, [searchParams, items]);

  const filtered = useMemo(
    () =>
      items.filter((a) => {
        const matchSearch =
          !search ||
          a.name.toLowerCase().includes(search.toLowerCase()) ||
          a.formation.toLowerCase().includes(search.toLowerCase()) ||
          a.id.toLowerCase().includes(search.toLowerCase()) ||
          a.phone.includes(search);
        const matchPayment =
          paymentFilter === "tous" || a.paymentStatus === paymentFilter;
        return matchSearch && matchPayment;
      }),
    [items, search, paymentFilter]
  );

  const {
    page,
    setPage,
    pageItems,
    totalPages,
    totalItems,
    rangeStart,
    rangeEnd,
  } = useDashboardPagination(filtered, [search, paymentFilter]);

  const avgProgress =
    items.length > 0
      ? Math.round(items.reduce((s, a) => s + a.progress, 0) / items.length)
      : 0;

  function openDetail(a: AdminApprenant) {
    setDetail(a);
    setSheetOpen(true);
  }

  function handleRegistered(apprenant: AdminApprenant) {
    setItems((prev) => [apprenant, ...prev]);
    setDetail(apprenant);
    setSheetOpen(true);
    toast({
      title: "Apprenant inscrit",
      description: `${apprenant.name} a été ajouté à la liste.`,
    });
  }

  function exportCsv() {
    downloadCsv(
      "apprenants-cmc.csv",
      ["Réf.", "Nom", "Téléphone", "Formation", "Progression", "Paiement", "Échéance"],
      filtered.map((a) => [
        a.id,
        a.name,
        a.phone,
        a.formation,
        `${a.progress}%`,
        a.paymentStatus,
        a.nextTranche ?? "—",
      ])
    );
    toast({ title: "Exportation réussie", description: `${filtered.length} apprenants` });
  }

  return (
    <DashboardShell title="Apprenants" subtitle="Suivi des parcours et progression">
      <div className="space-y-6">
        <PageInsights
          title="Suivi apprenants"
          items={[
            { label: "Actifs", value: String(dashboardStats.apprenantsActifs) },
            { label: "Remplissage moyen", value: `${dashboardStats.tauxRemplissage}%` },
            {
              label: "Paiements en retard",
              value: String(items.filter((a) => a.paymentStatus === "retard").length),
              href: "/dashboard/paiements",
            },
          ]}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Apprenants actifs"
            value={String(dashboardStats.apprenantsActifs)}
            trend={dashboardStats.apprenantsTrend}
            icon={Users}
            accent="green"
          />
          <StatCard
            title="Progression moyenne"
            value={`${avgProgress}%`}
            icon={Users}
            accent="blue"
          />
          <StatCard
            title="À risque (retard)"
            value={String(items.filter((a) => a.paymentStatus === "retard").length)}
            icon={Users}
            accent="orange"
            href="/dashboard/paiements"
          />
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-[#1E3A5F]/15 bg-gradient-to-r from-[#1E3A5F]/8 to-[#F97316]/5 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E3A5F] text-white shadow-md">
              <UserPlus className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display font-bold text-[#111827]">Inscription manuelle</p>
              <p className="mt-1 text-sm text-[#6B7280]">
                Ajoutez un apprenant inscrit sur place au secrétariat (fiche + dossier).
              </p>
            </div>
          </div>
          <Can permission="apprenants.create">
            <RegisterApprenantTrigger
              onRegistered={(apprenant) => handleRegistered(apprenant)}
            />
          </Can>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
          <div className="space-y-4 border-b border-gray-100 bg-[#F9FAFB]/80 p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative min-w-0 flex-1 lg:max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                <Input
                  placeholder="Rechercher nom, formation, référence, téléphone…"
                  className="h-11 rounded-xl border-gray-200 bg-white pl-10 shadow-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Can permission="apprenants.create">
                  <RegisterApprenantTrigger
                    variant="outline"
                    label="Nouvel apprenant"
                    onRegistered={(apprenant) => handleRegistered(apprenant)}
                  />
                </Can>
                <RecordPaymentTrigger label="Paiement" size="sm" />
                <Can permission="apprenants.export">
                  <Button variant="outline" size="sm" className="gap-1.5" onClick={exportCsv}>
                    <Download className="h-4 w-4" />
                    Exporter
                  </Button>
                </Can>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none">
              {PAYMENT_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setPaymentFilter(f)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all",
                    paymentFilter === f
                      ? "bg-[#1E3A5F] text-white shadow-md"
                      : "bg-white text-[#6B7280] ring-1 ring-gray-200 hover:bg-gray-50"
                  )}
                >
                  {PAYMENT_FILTER_LABELS[f]}
                  {f !== "tous" && (
                    <span className="ml-1.5 opacity-80">
                      ({items.filter((a) => a.paymentStatus === f).length})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <DataTable className="rounded-none border-0 shadow-none">
            <table className={dashboardTableClass}>
              <DataTableHeader>
                <Th>Réf.</Th>
                <Th>Apprenant</Th>
                <Th>Contact</Th>
                <Th>Formation</Th>
                <Th>Progression</Th>
                <Th>Paiement</Th>
                <Th>Échéance</Th>
                <Th align="right">Actions</Th>
              </DataTableHeader>
              <DataTableBody>
                {pageItems.length === 0 ? (
                  <tr>
                    <Td colSpan={8} centered className="py-16">
                      <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
                        <Users className="h-10 w-10 text-[#D1D5DB]" />
                        <p className="font-semibold text-[#111827]">Aucun apprenant</p>
                        <p className="text-sm text-[#6B7280]">
                          Modifiez la recherche ou le filtre de paiement.
                        </p>
                      </div>
                    </Td>
                  </tr>
                ) : (
                  pageItems.map((a) => (
                    <tr
                      key={a.id}
                      className={cn(
                        "group border-b border-gray-50 transition-colors last:border-0 hover:bg-[#1E3A5F]/[0.03]",
                        a.paymentStatus === "retard" && "bg-red-50/30"
                      )}
                    >
                      <Td>
                        <span className="font-mono text-[11px] font-medium text-[#6B7280]">
                          {a.id}
                        </span>
                      </Td>
                      <Td>
                        <button
                          type="button"
                          onClick={() => openDetail(a)}
                          className="flex items-start gap-2 text-left"
                        >
                          <span
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white",
                              a.progress >= 80
                                ? "bg-gradient-to-br from-emerald-500 to-emerald-600"
                                : "bg-gradient-to-br from-[#1E3A5F] to-[#254a73]"
                            )}
                          >
                            {getInitials(a.name)}
                          </span>
                          <span className="min-w-0">
                            <p className="break-words font-semibold leading-snug text-[#111827] transition-colors group-hover:text-[#1E3A5F]">
                              {a.name}
                            </p>
                            {a.city && (
                              <p className="break-words text-xs leading-snug text-[#6B7280]">
                                {a.city}
                              </p>
                            )}
                          </span>
                        </button>
                      </Td>
                      <Td>
                        <a
                          href={toTelHref(a.phone)}
                          className="block text-sm font-medium text-[#1E3A5F] hover:underline"
                        >
                          {a.phone}
                        </a>
                        {a.email && (
                          <p className="text-xs text-[#6B7280]">{a.email}</p>
                        )}
                      </Td>
                      <Td className={formationColumnClass}>
                        <p
                          className={cn(formationNameCellClass, "font-medium text-[#111827]")}
                          title={a.formation}
                        >
                          {a.formation}
                        </p>
                        {a.domain && (
                          <p
                            className="truncate text-xs leading-snug text-[#6B7280]"
                            title={a.domain}
                          >
                            {a.domain}
                          </p>
                        )}
                      </Td>
                      <Td>
                        <div className="flex min-w-0 items-center gap-2">
                          <div className="h-2 min-w-[4rem] max-w-[6rem] flex-1 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#1E3A5F] via-[#3b6ea8] to-[#F97316]"
                              style={{ width: `${Math.min(a.progress, 100)}%` }}
                            />
                          </div>
                          <span
                            className={cn(
                              "shrink-0 text-sm font-bold tabular-nums",
                              a.progress >= 80
                                ? "text-emerald-600"
                                : a.progress >= 50
                                  ? "text-[#1E3A5F]"
                                  : "text-[#6B7280]"
                            )}
                          >
                            {a.progress}%
                          </span>
                        </div>
                      </Td>
                      <Td>
                        <PaymentStatusBadge status={a.paymentStatus} />
                      </Td>
                      <Td>
                        {a.nextTranche ? (
                          <span
                            className={cn(
                              "text-sm",
                              a.paymentStatus === "retard"
                                ? "font-semibold text-red-600"
                                : "text-[#6B7280]"
                            )}
                          >
                            {a.nextTranche}
                          </span>
                        ) : (
                          <span className="text-sm text-[#9CA3AF]">—</span>
                        )}
                      </Td>
                      <Td align="right">
                        <div className="flex flex-wrap items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 text-[#6B7280] hover:text-[#1E3A5F]"
                            asChild
                          >
                            <a href={toTelHref(a.phone)} aria-label="Appeler">
                              <Phone className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 text-[#6B7280] hover:text-[#1E3A5F]"
                            aria-label="Voir la fiche"
                            onClick={() => openDetail(a)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <RecordPaymentTrigger
                            size="sm"
                            variant="outline"
                            label="Paiement"
                            preselectedApprenantId={a.id}
                          />
                          {a.progress >= 80 && (
                            <IssueCertificateTrigger
                              size="sm"
                              variant="outline"
                              label="Certificat"
                              preselectedApprenantId={a.id}
                            />
                          )}
                        </div>
                      </Td>
                    </tr>
                  ))
                )}
              </DataTableBody>
            </table>
          </DataTable>

          <div className="border-t border-gray-100 bg-[#F9FAFB]/50 px-4 py-3 sm:px-5">
            <DashboardPagination
              currentPage={page}
              totalPages={totalPages}
              totalItems={totalItems}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              onPageChange={setPage}
              itemLabel="apprenants"
              className="border-t-0 pt-0"
            />
          </div>
        </div>
      </div>

      <ApprenantDetailSheet
        apprenant={detail}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </DashboardShell>
  );
}

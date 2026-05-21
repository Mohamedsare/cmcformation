"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, Filter, Phone } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/shell";
import { RegisterApprenantTrigger } from "@/components/dashboard/register-apprenant-dialog";
import { PageInsights } from "@/components/dashboard/page-insights";
import { StatCard } from "@/components/dashboard/stat-card";
import { PipelineStatusChart } from "@/components/dashboard/decision-widgets";
import { InscriptionDetailSheet } from "@/components/dashboard/inscription-detail-sheet";
import { ActionDropdown } from "@/components/dashboard/action-dropdown";
import { InscriptionStatusBadge } from "@/components/dashboard/status-badge";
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
  dashboardStats,
  pipelineSummary,
  inscriptions as initialInscriptions,
  type AdminInscription,
  type InscriptionStatus,
} from "@/data/admin/mock-data";
import { downloadCsv, toTelHref } from "@/lib/dashboard/export";
import { cn } from "@/lib/utils";
import { UserCheck, MessageCircle, CheckCircle2, XCircle, Copy } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";
import { Can } from "@/components/dashboard/can";
const filters: (InscriptionStatus | "tous")[] = [
  "tous",
  "nouveau",
  "en_cours",
  "valide",
  "refuse",
];

export default function InscriptionsPage() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [items, setItems] = useState<AdminInscription[]>(initialInscriptions);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<InscriptionStatus | "tous">("tous");
  const [detail, setDetail] = useState<AdminInscription | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      const found = items.find((i) => i.id === q || i.name.toLowerCase().includes(q.toLowerCase()));
      if (found) {
        setDetail(found);
        setSheetOpen(true);
      } else {
        setSearch(q);
      }
    }
  }, [searchParams, items]);

  const filtered = items.filter((i) => {
    const matchSearch =
      !search ||
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.formation.toLowerCase().includes(search.toLowerCase()) ||
      i.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "tous" || i.status === status;
    return matchSearch && matchStatus;
  });

  const {
    page,
    setPage,
    pageItems,
    totalPages,
    totalItems,
    rangeStart,
    rangeEnd,
  } = useDashboardPagination(filtered, [search, status]);

  function openDetail(ins: AdminInscription) {
    setDetail(ins);
    setSheetOpen(true);
  }

  function updateStatus(id: string, newStatus: InscriptionStatus) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
    );
    setDetail((d) => (d?.id === id ? { ...d, status: newStatus } : d));
  }

  function exportCsv() {
    downloadCsv(
      "inscriptions-cmc.csv",
      ["ID", "Nom", "Téléphone", "Ville", "Formation", "Niveau", "Statut", "Date"],
      filtered.map((i) => [
        i.id,
        i.name,
        i.phone,
        i.city,
        i.formation,
        i.level,
        i.status,
        i.date,
      ])
    );
    toast({ title: "Export réussi", description: `${filtered.length} lignes` });
  }

  return (
    <DashboardShell
      title="Gestion des inscriptions"
      subtitle="Demandes d'inscription et suivi des candidats"
    >
      <div className="space-y-6">
        <PageInsights
          title="Décisions inscriptions"
          tip="Priorisez les nouveaux dossiers et les filières à forte demande."
          items={[
            {
              label: "À traiter aujourd'hui",
              value: String(dashboardStats.demandesEnAttente),
              href: "/dashboard/inscriptions",
            },
            {
              label: "Taux conversion",
              value: `${dashboardStats.tauxConversion}%`,
            },
            {
              label: "Prospects chauds",
              value: String(dashboardStats.prospectsChauds),
            },
          ]}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total demandes"
            value={String(items.length)}
            icon={UserCheck}
            accent="blue"
          />
          <StatCard
            title="Nouveaux"
            value={String(items.filter((i) => i.status === "nouveau").length)}
            icon={UserCheck}
            accent="orange"
          />
          <StatCard
            title="En cours"
            value={String(items.filter((i) => i.status === "en_cours").length)}
            icon={UserCheck}
            accent="purple"
          />
          <StatCard
            title="Validés"
            value={String(items.filter((i) => i.status === "valide").length)}
            icon={UserCheck}
            accent="green"
          />
        </div>

        <div className="max-w-md">
          <PipelineStatusChart
            data={pipelineSummary.map((p) => ({
              label: p.label,
              count: p.count,
              color: p.color,
            }))}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Can permission="inscriptions.create">
            <RegisterApprenantTrigger
              onRegistered={(apprenant, inscription) => {
                setItems((prev) => [inscription, ...prev]);
                toast({
                  title: "Inscription manuelle créée",
                  description: `${apprenant.name} — consultez Apprenants`,
                });
              }}
            />
          </Can>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Input
              placeholder="Rechercher par nom, formation, ID..."
              className="h-11 rounded-xl pl-4"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Can permission="inscriptions.export">
            <Button variant="accent" onClick={exportCsv}>
              <Filter className="h-4 w-4" />
              Exporter
            </Button>
          </Can>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setStatus(f)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-semibold capitalize",
                status === f
                  ? "bg-[#1E3A5F] text-white"
                  : "bg-white text-[#6B7280] ring-1 ring-gray-200"
              )}
            >
              {f === "tous" ? "Tous" : f.replace("_", " ")}
            </button>
          ))}
        </div>

        <DataTable>
          <table className={dashboardTableClass}>
            <DataTableHeader>
              <Th>ID</Th>
              <Th>Candidat</Th>
              <Th>Contact</Th>
              <Th>Formation</Th>
              <Th>Niveau</Th>
              <Th>Statut</Th>
              <Th>Date</Th>
              <Th>Actions</Th>
            </DataTableHeader>
            <DataTableBody>
              {pageItems.length === 0 ? (
                <tr>
                  <Td colSpan={8} centered className="py-12 text-[#6B7280]">
                    Aucune demande ne correspond à vos critères.
                  </Td>
                </tr>
              ) : (
              pageItems.map((ins) => (
                <tr key={ins.id} className="hover:bg-[#F9FAFB]/80">
                  <Td className="font-mono text-xs">{ins.id}</Td>
                  <Td>
                    <button
                      type="button"
                      className="text-left hover:text-[#1E3A5F]"
                      onClick={() => openDetail(ins)}
                    >
                      <p className="font-semibold">{ins.name}</p>
                      <p className="text-xs text-[#6B7280]">{ins.city}</p>
                    </button>
                  </Td>
                  <Td>
                    <p className="text-sm">{ins.phone}</p>
                    {ins.email && (
                      <p className="text-xs text-[#6B7280]">{ins.email}</p>
                    )}
                  </Td>
                  <Td className={formationColumnClass}>
                    <span
                      className={cn(formationNameCellClass, "font-medium")}
                      title={ins.formation}
                    >
                      {ins.formation}
                    </span>
                  </Td>
                  <Td>{ins.level}</Td>
                  <Td>
                    <InscriptionStatusBadge status={ins.status} />
                  </Td>
                  <Td className="text-[#6B7280]">{ins.date}</Td>
                  <Td>
                    <div className="flex flex-wrap gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                        aria-label="Voir"
                        onClick={() => openDetail(ins)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
                        <a href={toTelHref(ins.phone)} aria-label="Appeler">
                          <Phone className="h-4 w-4" />
                        </a>
                      </Button>
                      <ActionDropdown
                        items={[
                          {
                            label: "Valider",
                            icon: CheckCircle2,
                            onClick: () => updateStatus(ins.id, "valide"),
                          },
                          {
                            label: "En cours",
                            icon: UserCheck,
                            onClick: () => updateStatus(ins.id, "en_cours"),
                          },
                          {
                            label: "Refuser",
                            icon: XCircle,
                            destructive: true,
                            onClick: () => updateStatus(ins.id, "refuse"),
                          },
                          {
                            label: "WhatsApp",
                            icon: MessageCircle,
                            onClick: () => {
                              window.open(
                                buildWhatsAppUrl(
                                  ins.phone,
                                  `Bonjour ${ins.name.split(" ")[0]}, CMC Formation — dossier ${ins.id}.`
                                ),
                                "_blank"
                              );
                            },
                          },
                          {
                            label: "Copier ID",
                            icon: Copy,
                            onClick: () => {
                              navigator.clipboard.writeText(ins.id);
                              toast({ title: "ID copié" });
                            },
                          },
                        ]}
                      />
                    </div>
                  </Td>
                </tr>
              )))}
            </DataTableBody>
          </table>
        </DataTable>

        <DashboardPagination
          currentPage={page}
          totalPages={totalPages}
          totalItems={totalItems}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          onPageChange={setPage}
          itemLabel="demandes"
        />
      </div>

      <InscriptionDetailSheet
        inscription={detail}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onStatusChange={updateStatus}
      />
    </DashboardShell>
  );
}

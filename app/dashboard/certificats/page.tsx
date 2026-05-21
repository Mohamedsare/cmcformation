"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Download,
  Eye,
  FileText,
  Filter,
  Search,
  ShieldOff,
  UserCheck,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/shell";
import { PageInsights } from "@/components/dashboard/page-insights";
import { StatCard } from "@/components/dashboard/stat-card";
import { CertificateStatusBadge } from "@/components/dashboard/certificate-status-badge";
import { IssueCertificateTrigger } from "@/components/dashboard/issue-certificate-dialog";
import { RegisterApprenantTrigger } from "@/components/dashboard/register-apprenant-dialog";
import { CertificatePreviewDialog } from "@/components/dashboard/certificate-preview-dialog";
import { ActionDropdown } from "@/components/dashboard/action-dropdown";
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
  certificates as initialCertificates,
  apprenants,
  type AdminCertificate,
  type CertificateStatus,
} from "@/data/admin/mock-data";
import { useToast } from "@/components/dashboard/toast";
import { downloadCsv } from "@/lib/dashboard/export";
import {
  CERTIFICATE_STATUS_LABELS,
  type CertificateData,
} from "@/lib/certificate";
import { cn } from "@/lib/utils";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";

const statusFilters: (CertificateStatus | "tous")[] = [
  "tous",
  "eligible",
  "pending_review",
  "issued",
  "revoked",
];

function statusFilterLabel(status: CertificateStatus | "tous"): string {
  if (status === "tous") return "Tous";
  return CERTIFICATE_STATUS_LABELS[status];
}

function toCertificateData(c: AdminCertificate): CertificateData {
  return {
    id: c.id,
    certificateNumber: c.certificateNumber,
    verificationCode: c.verificationCode,
    apprenantId: c.apprenantId,
    apprenantName: c.apprenantName,
    formation: c.formation,
    domain: c.domain,
    level: c.level,
    mention: c.mention,
    status: c.status === "eligible" ? "issued" : c.status,
    sessionStart: c.sessionStart,
    sessionEnd: c.sessionEnd,
    issueDate: c.issueDate ?? new Date().toISOString().slice(0, 10),
    duration: c.duration,
    issuedBy: c.issuedBy ?? "Direction CMC Formation",
    progressAtIssue: c.progressAtIssue,
    notes: c.notes,
  };
}

export default function CertificatsPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<AdminCertificate[]>(initialCertificates);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<CertificateStatus | "tous">("tous");
  const [preview, setPreview] = useState<CertificateData | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const issued = items.filter((c) => c.status === "issued").length;
  const eligible = items.filter((c) => c.status === "eligible").length;
  const pending = items.filter((c) => c.status === "pending_review").length;

  const eligibleWithoutCert = useMemo(() => {
    const withCert = new Set(items.filter((c) => c.status === "issued").map((c) => c.apprenantId));
    return apprenants.filter((a) => a.progress >= 80 && !withCert.has(a.id));
  }, [items]);

  const filtered = items.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      c.apprenantName.toLowerCase().includes(q) ||
      c.certificateNumber.toLowerCase().includes(q) ||
      c.formation.toLowerCase().includes(q) ||
      c.verificationCode.toLowerCase().includes(q);
    const matchStatus = status === "tous" || c.status === status;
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

  function openPreview(c: AdminCertificate) {
    if (c.status !== "issued" && c.status !== "revoked") {
      toast({
        type: "info",
        title: "Certificat non délivré",
        description: "Émettez d'abord le certificat pour l'aperçu officiel.",
      });
      return;
    }
    setPreview(toCertificateData(c));
    setPreviewOpen(true);
  }

  function revoke(id: string) {
    setItems((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "revoked" as const } : c))
    );
    toast({ type: "info", title: "Certificat révoqué" });
  }

  function markPending(id: string) {
    setItems((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: "pending_review" as const } : c
      )
    );
    toast({ title: "En attente de validation direction" });
  }

  function exportList() {
    downloadCsv(
      "certificats-cmc.csv",
      [
        "N° Certificat",
        "Code vérif.",
        "Apprenant",
        "Formation",
        "Mention",
        "Statut",
        "Date délivrance",
      ],
      filtered.map((c) => [
        c.certificateNumber,
        c.verificationCode,
        c.apprenantName,
        c.formation,
        c.mention,
        c.status,
        c.issueDate ?? "—",
      ])
    );
    toast({ title: "Export téléchargé" });
  }

  return (
    <DashboardShell
      title="Certificats"
      subtitle="Délivrance, vérification et gestion des attestations de fin de formation"
    >
      <div className="space-y-6">
        <PageInsights
          title="Pilotage certificats"
          tip="Délivrez les certificats uniquement aux apprenants ayant terminé leur parcours (≥ 80%)."
          items={[
            { label: "Délivrés", value: String(issued) },
            { label: "Éligibles", value: String(eligible + eligibleWithoutCert.length) },
            { label: "En validation", value: String(pending) },
          ]}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Certificats délivrés" value={String(issued)} icon={Award} accent="green" />
          <StatCard title="Éligibles" value={String(eligible)} icon={UserCheck} accent="blue" />
          <StatCard
            title="Apprenants prêts"
            value={String(eligibleWithoutCert.length)}
            icon={FileText}
            accent="orange"
          />
          <StatCard title="En validation" value={String(pending)} icon={Award} accent="purple" />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <IssueCertificateTrigger
            onIssued={(cert) => setItems((prev) => [cert, ...prev])}
          />
          <RegisterApprenantTrigger
            variant="outline"
            onRegistered={() =>
              toast({
                type: "info",
                title: "Inscription enregistrée",
                description: "L'apprenant pourra recevoir un certificat à la fin du parcours.",
              })
            }
          />
          <Button variant="outline" onClick={exportList}>
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        </div>

        {eligibleWithoutCert.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
            <p className="font-semibold text-amber-900">
              {eligibleWithoutCert.length} apprenant(s) prêt(s) sans certificat
            </p>
            <p className="mt-1 text-sm text-amber-800">
              Progression ≥ 80% — vous pouvez délivrer leur certificat maintenant.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {eligibleWithoutCert.slice(0, 4).map((a) => (
                <IssueCertificateTrigger
                  key={a.id}
                  size="sm"
                  variant="outline"
                  label={a.name.split(" ")[0]}
                  preselectedApprenantId={a.id}
                  onIssued={(cert) => setItems((prev) => [cert, ...prev])}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <Input
              placeholder="Rechercher apprenant, n° certificat, code..."
              className="h-11 rounded-xl pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {statusFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setStatus(f)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-semibold",
                status === f
                  ? "bg-[#1E3A5F] text-white"
                  : "bg-white text-[#6B7280] ring-1 ring-gray-200"
              )}
            >
              {statusFilterLabel(f)}
            </button>
          ))}
        </div>

        <DataTable>
          <table className={dashboardTableClass}>
            <DataTableHeader>
              <Th>N° Certificat</Th>
              <Th>Apprenant</Th>
              <Th>Formation</Th>
              <Th>Mention</Th>
              <Th>Statut</Th>
              <Th>Délivrance</Th>
              <Th>Vérification</Th>
              <Th>Actions</Th>
            </DataTableHeader>
            <DataTableBody>
              {pageItems.length === 0 ? (
                <tr>
                  <Td colSpan={8} centered className="py-12 text-[#6B7280]">
                    Aucun certificat ne correspond à vos critères.
                  </Td>
                </tr>
              ) : (
              pageItems.map((c) => (
                <tr key={c.id} className="hover:bg-[#F9FAFB]/80">
                  <Td className="font-mono text-xs font-semibold text-[#1E3A5F]">
                    {c.certificateNumber}
                  </Td>
                  <Td>
                    <p className="font-medium">{c.apprenantName}</p>
                    <p className="font-mono text-xs text-[#6B7280]">{c.apprenantId}</p>
                  </Td>
                  <Td className={formationColumnClass}>
                    <span className={formationNameCellClass} title={c.formation}>
                      {c.formation}
                    </span>
                  </Td>
                  <Td>
                    <span className="font-semibold text-[#C9A227]">{c.mention}</span>
                  </Td>
                  <Td>
                    <CertificateStatusBadge status={c.status} />
                  </Td>
                  <Td className="text-[#6B7280]">{c.issueDate ?? "—"}</Td>
                  <Td className="font-mono text-[10px] text-[#6B7280]">
                    {c.verificationCode}
                  </Td>
                  <Td>
                    <div className="flex flex-wrap gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                        aria-label="Voir certificat"
                        onClick={() => openPreview(c)}
                        disabled={c.status === "eligible"}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {c.status === "eligible" && (
                        <IssueCertificateTrigger
                          size="sm"
                          variant="outline"
                          label="Émettre"
                          preselectedApprenantId={c.apprenantId}
                          onIssued={(cert) =>
                            setItems((prev) =>
                              prev.map((row) => (row.id === c.id ? cert : row))
                            )
                          }
                        />
                      )}
                      <ActionDropdown
                        items={[
                          {
                            label: "Aperçu / Imprimer",
                            icon: FileText,
                            onClick: () => openPreview(c),
                            disabled: c.status === "eligible",
                          },
                          {
                            label: "Mettre en validation",
                            icon: Filter,
                            onClick: () => markPending(c.id),
                            disabled: c.status !== "eligible",
                          },
                          {
                            label: "Révoquer",
                            icon: ShieldOff,
                            destructive: true,
                            onClick: () => revoke(c.id),
                            disabled: c.status !== "issued",
                          },
                          {
                            label: "Fiche apprenant",
                            icon: UserCheck,
                            onClick: () =>
                              window.location.assign(
                                `/dashboard/apprenants?q=${c.apprenantId}`
                              ),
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
          itemLabel="certificats"
        />

        <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
          <h3 className="font-display font-bold">Vérification d&apos;authenticité</h3>
          <p className="mt-1 text-sm text-[#6B7280]">
            Chaque certificat possède un numéro unique et un code de vérification communiqué à
            l&apos;apprenant.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <Input
                placeholder="Entrer le code de vérification (ex. CMC-A7K2M9-X4F2)"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const code = (e.target as HTMLInputElement).value.trim();
                    const found = items.find(
                      (c) =>
                        c.verificationCode.toLowerCase() === code.toLowerCase()
                    );
                    if (found) openPreview(found);
                    else toast({ type: "error", title: "Code non trouvé" });
                  }
                }}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                const first = items.find((c) => c.status === "issued");
                if (first) openPreview(first);
              }}
            >
              Exemple
            </Button>
          </div>
        </div>

        <p className="text-sm text-[#6B7280]">
          <Link href="/dashboard/apprenants" className="font-semibold text-[#1E3A5F] hover:underline">
            Gérer les apprenants
          </Link>
          {" · "}
          Les certificats sont générés au format imprimable (A4 paysage).
        </p>
      </div>

      <CertificatePreviewDialog
        certificate={preview}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </DashboardShell>
  );
}

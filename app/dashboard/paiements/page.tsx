"use client";

import { useState } from "react";
import { Download, FileText, Wallet } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/shell";
import { PageInsights } from "@/components/dashboard/page-insights";
import { StatCard } from "@/components/dashboard/stat-card";
import { PaymentAgingChart } from "@/components/dashboard/decision-widgets";
import { RecordPaymentTrigger } from "@/components/dashboard/record-payment-dialog";
import { InvoicePreviewDialog } from "@/components/dashboard/invoice-preview-dialog";
import { PaymentStatusBadge } from "@/components/dashboard/status-badge";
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
import {
  payments as initialPayments,
  dashboardStats,
  apprenants,
  paymentAging,
  type AdminPayment,
} from "@/data/admin/mock-data";
import { cn, formatFCFA } from "@/lib/utils";
import { downloadCsv } from "@/lib/dashboard/export";
import { useToast } from "@/components/dashboard/toast";
import {
  rebuildInvoiceFromPayment,
  type InvoiceData,
} from "@/lib/invoice";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";

export default function PaiementsPage() {
  const { toast } = useToast();
  const [localPayments, setLocalPayments] = useState<AdminPayment[]>(initialPayments);
  const [invoicesByPaymentId, setInvoicesByPaymentId] = useState<
    Record<string, InvoiceData>
  >({});
  const [previewInvoice, setPreviewInvoice] = useState<InvoiceData | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const totalEncaisse = localPayments
    .filter((p) => p.status === "paye")
    .reduce((s, p) => s + p.amount, 0);

  const {
    page,
    setPage,
    pageItems,
    totalPages,
    totalItems,
    rangeStart,
    rangeEnd,
  } = useDashboardPagination(localPayments);

  function openInvoice(payment: AdminPayment) {
    const stored = invoicesByPaymentId[payment.id];
    if (stored) {
      setPreviewInvoice(stored);
      setPreviewOpen(true);
      return;
    }
    const learner = apprenants.find((a) => a.name === payment.apprenant);
    const invoice = rebuildInvoiceFromPayment(payment, {
      id: learner?.id ?? "APP-000",
      phone: learner?.phone ?? "+226 70 00 00 00",
    });
    setPreviewInvoice(invoice);
    setPreviewOpen(true);
  }

  return (
    <DashboardShell
      title="Paiements & finances"
      subtitle="Enregistrement, facturation et relances"
    >
      <div className="space-y-6">
        <PageInsights
          title="Décisions financières"
          tip="Relancez les +30 jours en priorité pour limiter les impayés."
          items={[
            {
              label: "Impayés totaux",
              value: formatFCFA(dashboardStats.impayesTotal),
            },
            {
              label: "Retards actifs",
              value: String(dashboardStats.paiementsRetard),
            },
            {
              label: "Revenus mois",
              value: formatFCFA(dashboardStats.revenusMois),
            },
          ]}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <RecordPaymentTrigger
            onPaymentRecorded={(payment, invoice) => {
              setLocalPayments((prev) => [payment, ...prev]);
              setInvoicesByPaymentId((prev) => ({
                ...prev,
                [payment.id]: invoice,
              }));
            }}
          />
          <Button
            variant="outline"
            onClick={() => {
              downloadCsv(
                "paiements-cmc.csv",
                ["ID", "Apprenant", "Formation", "Tranche", "Montant", "Statut", "Date"],
                localPayments.map((p) => [
                  p.id,
                  p.apprenant,
                  p.formation,
                  p.tranche,
                  p.amount,
                  p.status,
                  p.date,
                ])
              );
              toast({ title: "Rapport exporté", description: "paiements-cmc.csv" });
            }}
          >
            <Download className="h-4 w-4" />
            Exporter rapport
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <PaymentAgingChart data={paymentAging} />
          <div className="grid gap-4">
            <StatCard
              title="Encaissements (période)"
              value={formatFCFA(totalEncaisse)}
              icon={Wallet}
              accent="green"
            />
            <StatCard
              title="En retard"
              value={String(dashboardStats.paiementsRetard)}
              icon={Wallet}
              accent="orange"
            />
            <StatCard
              title="Revenus mensuels"
              value={formatFCFA(dashboardStats.revenusMois)}
              trend={dashboardStats.revenusTrend}
              icon={Wallet}
              accent="blue"
            />
          </div>
        </div>

        <DataTable>
          <table className={dashboardTableClass}>
            <DataTableHeader>
              <Th>ID</Th>
              <Th>Apprenant</Th>
              <Th>Formation</Th>
              <Th>Tranche</Th>
              <Th>Montant</Th>
              <Th>Statut</Th>
              <Th>Date</Th>
              <Th className="text-right">Actions</Th>
            </DataTableHeader>
            <DataTableBody>
              {pageItems.map((p) => (
                <tr key={p.id} className="hover:bg-[#F9FAFB]/80">
                  <Td className="font-mono text-xs">{p.id}</Td>
                  <Td>
                    <span className="font-medium">{p.apprenant}</span>
                  </Td>
                  <Td className={formationColumnClass}>
                    <span className={formationNameCellClass} title={p.formation}>
                      {p.formation}
                    </span>
                  </Td>
                  <Td>{p.tranche}</Td>
                  <Td className="font-bold text-[#111827]">{formatFCFA(p.amount)}</Td>
                  <Td>
                    <PaymentStatusBadge status={p.status} />
                  </Td>
                  <Td className="text-[#6B7280]">{p.date}</Td>
                  <Td className="text-right">
                    {p.status === "paye" ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1 text-[#1E3A5F]"
                        onClick={() => openInvoice(p)}
                      >
                        <FileText className="h-4 w-4" />
                        Facture
                      </Button>
                    ) : (
                      <RecordPaymentTrigger
                        size="sm"
                        variant="outline"
                        label="Encaisser"
                        preselectedApprenantId={
                          apprenants.find((a) => a.name === p.apprenant)?.id
                        }
                        defaultAmount={p.amount}
                        defaultTranche={p.tranche}
                        onPaymentRecorded={(payment, invoice) => {
                          setLocalPayments((prev) =>
                            prev.map((row) =>
                              row.id === p.id
                                ? {
                                    ...payment,
                                    id: p.id,
                                    status: "paye" as const,
                                  }
                                : row
                            )
                          );
                          setInvoicesByPaymentId((prev) => ({
                            ...prev,
                            [p.id]: { ...invoice, paymentId: p.id },
                          }));
                        }}
                      />
                    )}
                  </Td>
                </tr>
              ))}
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
          itemLabel="paiements"
        />
      </div>

      <InvoicePreviewDialog
        invoice={previewInvoice}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </DashboardShell>
  );
}

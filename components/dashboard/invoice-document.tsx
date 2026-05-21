"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import {
  type InvoiceData,
  PAYMENT_METHOD_LABELS,
  formatInvoiceDate,
  getIssuerInfo,
} from "@/lib/invoice";
import { formatFCFA } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface InvoiceDocumentProps {
  invoice: InvoiceData;
  className?: string;
  showPaidStamp?: boolean;
}

export function InvoiceDocument({
  invoice,
  className,
  showPaidStamp = true,
}: InvoiceDocumentProps) {
  const issuer = getIssuerInfo();

  return (
    <article
      id="cmc-invoice-document"
      className={cn(
        "invoice-document relative mx-auto w-full max-w-[210mm] overflow-hidden rounded-sm bg-white text-[#111827] shadow-xl",
        className
      )}
    >
      {/* Bandeau */}
      <div className="relative bg-gradient-to-r from-[#1E3A5F] via-[#254a73] to-[#1E3A5F] px-8 py-6 text-white">
        <div className="absolute inset-0 opacity-10">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, transparent, transparent 8px, rgba(255,255,255,.08) 8px, rgba(255,255,255,.08) 16px)",
            }}
          />
        </div>
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-white shadow-lg ring-2 ring-white/30">
              <Image
                src={issuer.logo}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div>
              <p className="font-display text-xl font-bold tracking-tight">
                {issuer.name}
              </p>
              <p className="text-xs text-white/80">{issuer.legalName}</p>
              <p className="mt-1 text-[10px] font-medium text-[#F97316]">
                Agrément n° {issuer.agrement}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Document officiel
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight">FACTURE</h1>
            <p className="mt-1 font-mono text-sm font-semibold text-[#F97316]">
              {invoice.invoiceNumber}
            </p>
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="grid gap-6 border-b border-gray-100 px-8 py-6 sm:grid-cols-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
            Émetteur
          </p>
          <p className="mt-2 font-semibold">{issuer.name}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{issuer.address}</p>
          <p className="text-xs text-[#4B5563]">{issuer.city}</p>
          <p className="mt-2 text-xs">
            {issuer.phones.join(" · ")}
          </p>
          <p className="text-xs text-[#1E3A5F]">{issuer.email}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
            Client / Apprenant
          </p>
          <p className="mt-2 font-display text-lg font-bold">{invoice.client.name}</p>
          <p className="mt-1 text-xs text-[#6B7280]">Réf. {invoice.client.id}</p>
          <p className="mt-2 text-sm">{invoice.client.phone}</p>
          {invoice.client.email && (
            <p className="text-sm text-[#1E3A5F]">{invoice.client.email}</p>
          )}
          <div className="mt-4 inline-block rounded-lg bg-[#F9FAFB] px-3 py-2 text-left text-xs sm:text-right">
            <p>
              <span className="text-[#6B7280]">Formation :</span>{" "}
              <span className="font-semibold">{invoice.formation}</span>
            </p>
            <p className="mt-0.5">
              <span className="text-[#6B7280]">Tranche :</span>{" "}
              <span className="font-semibold">{invoice.tranche}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 border-b border-gray-100 px-8 py-4 text-xs">
        <div>
          <span className="text-[#6B7280]">Date d&apos;émission</span>
          <p className="font-semibold">{formatInvoiceDate(invoice.issueDate)}</p>
        </div>
        <div>
          <span className="text-[#6B7280]">Date de paiement</span>
          <p className="font-semibold text-emerald-700">
            {formatInvoiceDate(invoice.paymentDate)}
          </p>
        </div>
        <div>
          <span className="text-[#6B7280]">Mode de règlement</span>
          <p className="font-semibold">{PAYMENT_METHOD_LABELS[invoice.paymentMethod]}</p>
        </div>
        <div>
          <span className="text-[#6B7280]">Réf. paiement</span>
          <p className="font-mono font-semibold">{invoice.paymentId}</p>
        </div>
      </div>

      {/* Tableau */}
      <div className="px-8 py-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-[#1E3A5F] bg-[#1E3A5F]/5">
              <th className="py-3 pr-4 text-left text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F]">
                Désignation
              </th>
              <th className="w-16 py-3 text-center text-[10px] font-bold uppercase text-[#1E3A5F]">
                Qté
              </th>
              <th className="w-32 py-3 text-right text-[10px] font-bold uppercase text-[#1E3A5F]">
                P.U.
              </th>
              <th className="w-36 py-3 pl-4 text-right text-[10px] font-bold uppercase text-[#1E3A5F]">
                Montant
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, i) => (
              <tr
                key={i}
                className={cn(
                  "border-b border-gray-100",
                  i % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]/50"
                )}
              >
                <td className="py-4 pr-4">
                  <p className="font-semibold text-[#111827]">{item.description}</p>
                  {item.detail && (
                    <p className="mt-0.5 text-xs text-[#6B7280]">{item.detail}</p>
                  )}
                </td>
                <td className="py-4 text-center font-medium">{item.quantity}</td>
                <td className="py-4 text-right text-[#4B5563]">
                  {formatFCFA(item.unitPrice)}
                </td>
                <td className="py-4 pl-4 text-right font-bold text-[#111827]">
                  {formatFCFA(item.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex justify-end">
          <div className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between text-[#6B7280]">
              <span>Sous-total HT</span>
              <span className="font-medium text-[#111827]">
                {formatFCFA(invoice.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#6B7280]">
              <span>TVA ({invoice.taxRate}%)</span>
              <span className="font-medium text-[#111827]">
                {invoice.taxAmount === 0 ? "Non applicable" : formatFCFA(invoice.taxAmount)}
              </span>
            </div>
            <div className="flex justify-between border-t-2 border-[#1E3A5F] pt-3">
              <span className="font-display font-bold text-[#1E3A5F]">TOTAL TTC</span>
              <span className="font-display text-xl font-bold text-[#F97316]">
                {formatFCFA(invoice.total)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#1E3A5F]/15 bg-gradient-to-br from-[#1E3A5F]/5 to-[#F97316]/5 p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
            Arrêté la présente facture à la somme de
          </p>
          <p className="mt-1 font-display text-sm font-semibold italic leading-snug text-[#111827]">
            {invoice.amountInWords}
          </p>
        </div>

        {invoice.notes && (
          <p className="mt-4 text-xs text-[#6B7280]">
            <span className="font-semibold">Note :</span> {invoice.notes}
          </p>
        )}
      </div>

      {/* Pied */}
      <div className="border-t border-gray-100 bg-[#F9FAFB] px-8 py-6">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold uppercase text-[#6B7280]">
              Conditions
            </p>
            <ul className="mt-2 space-y-1 text-[10px] leading-relaxed text-[#4B5563]">
              <li>• Facture acquittée — reçu valant quittance de paiement.</li>
              <li>• Centre agréé — {issuer.agrement}.</li>
              <li>• Conservez ce document pour vos démarches administratives.</li>
            </ul>
          </div>
          <div className="flex flex-col items-end">
            <p className="text-[10px] font-bold uppercase text-[#6B7280]">
              Cachet & signature
            </p>
            <div className="mt-4 flex h-20 w-48 items-end justify-center border-b-2 border-dashed border-gray-300">
              <span className="pb-1 text-[10px] text-[#9CA3AF]">Direction CMC Formation</span>
            </div>
          </div>
        </div>

        {/* Code-barres décoratif */}
        <div className="mt-6 flex items-end justify-between gap-4">
          <div className="flex h-10 items-end gap-px">
            {Array.from({ length: 42 }).map((_, i) => (
              <div
                key={i}
                className="bg-[#1E3A5F]"
                style={{
                  width: i % 3 === 0 ? 3 : i % 2 === 0 ? 2 : 1,
                  height: 12 + (i % 5) * 4,
                }}
              />
            ))}
          </div>
          <p className="font-mono text-[9px] text-[#9CA3AF]">
            {invoice.invoiceNumber} · {invoice.paymentId}
          </p>
        </div>
      </div>

      {showPaidStamp && (
        <div
          className="pointer-events-none absolute right-8 top-32 rotate-[-12deg] select-none"
          aria-hidden
        >
          <div className="flex items-center gap-2 rounded-lg border-4 border-emerald-600 px-6 py-3 text-emerald-600 opacity-90">
            <CheckCircle2 className="h-8 w-8" />
            <span className="font-display text-2xl font-black tracking-widest">
              PAYÉ
            </span>
          </div>
        </div>
      )}
    </article>
  );
}

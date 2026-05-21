import { cn } from "@/lib/utils";
import type { InscriptionStatus, PaymentStatus } from "@/data/admin/mock-data";

const inscriptionStyles: Record<InscriptionStatus, string> = {
  nouveau: "bg-blue-500/15 text-blue-700",
  en_cours: "bg-amber-500/15 text-amber-700",
  valide: "bg-emerald-500/15 text-emerald-700",
  refuse: "bg-red-500/15 text-red-700",
};

const inscriptionLabels: Record<InscriptionStatus, string> = {
  nouveau: "Nouveau",
  en_cours: "En cours",
  valide: "Validé",
  refuse: "Refusé",
};

const paymentStyles: Record<PaymentStatus, string> = {
  paye: "bg-emerald-500/15 text-emerald-700",
  partiel: "bg-blue-500/15 text-blue-700",
  en_attente: "bg-amber-500/15 text-amber-700",
  retard: "bg-red-500/15 text-red-700",
};

const paymentLabels: Record<PaymentStatus, string> = {
  paye: "Payé",
  partiel: "Partiel",
  en_attente: "En attente",
  retard: "En retard",
};

export function InscriptionStatusBadge({ status }: { status: InscriptionStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        inscriptionStyles[status]
      )}
    >
      {inscriptionLabels[status]}
    </span>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        paymentStyles[status]
      )}
    >
      {paymentLabels[status]}
    </span>
  );
}

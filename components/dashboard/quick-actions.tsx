"use client";

import Link from "next/link";
import {
  FileText,
  MessageSquare,
  PlusCircle,
  Send,
  UserPlus,
  Wallet,
} from "lucide-react";
import { RecordPaymentTrigger } from "./record-payment-dialog";
import { RegisterApprenantTrigger } from "./register-apprenant-dialog";
import { useToast } from "./toast";
import { downloadCsv } from "@/lib/dashboard/export";
import { dashboardStats } from "@/data/admin/mock-data";

const linkActions = [
  { href: "/dashboard/certificats", label: "Certificats", icon: FileText },
  { href: "/dashboard/inscriptions", label: "Demandes web", icon: UserPlus },
  { href: "/dashboard/messages", label: "Répondre messages", icon: MessageSquare },
  { href: "/dashboard/paiements", label: "Relances impayés", icon: Send },
  { href: "/dashboard/formations", label: "Catalogue formations", icon: FileText },
  { href: "/inscription", label: "Lien public inscription", icon: PlusCircle, external: true },
];

export function QuickActions() {
  const { toast } = useToast();

  function exportMonthlyReport() {
    downloadCsv("rapport-mensuel-cmc.csv", ["Indicateur", "Valeur"], [
      ["Inscriptions mois", dashboardStats.inscriptionsMonth],
      ["Revenus mois", dashboardStats.revenusMois],
      ["Conversion", `${dashboardStats.tauxConversion}%`],
      ["Date export", new Date().toLocaleString("fr-FR")],
    ]);
    toast({ title: "Rapport mensuel téléchargé" });
  }

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm">
      <h3 className="font-display text-sm font-bold text-[#111827]">Actions rapides</h3>
      <p className="mt-0.5 text-xs text-[#6B7280]">Raccourcis pour décisions immédiates</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <RegisterApprenantTrigger variant="outline" size="sm" label="Inscrire apprenant" />
        <RecordPaymentTrigger
          variant="outline"
          size="sm"
          label="Enregistrer paiement"
        />
        {linkActions.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            target={a.external ? "_blank" : undefined}
            rel={a.external ? "noopener noreferrer" : undefined}
            className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-[#F9FAFB] px-3 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#F97316]/30 hover:bg-orange-50/50"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F]">
              <a.icon className="h-4 w-4" />
            </span>
            {a.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={exportMonthlyReport}
          className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-[#F9FAFB] px-3 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#F97316]/30 hover:bg-orange-50/50 sm:col-span-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F]">
            <Wallet className="h-4 w-4" />
          </span>
          Rapport mensuel (CSV)
        </button>
      </div>
    </div>
  );
}

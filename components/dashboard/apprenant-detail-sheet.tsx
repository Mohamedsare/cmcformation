"use client";

import { MessageCircle, Phone, Wallet } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PaymentStatusBadge } from "./status-badge";
import { RecordPaymentTrigger } from "./record-payment-dialog";
import { IssueCertificateTrigger } from "./issue-certificate-dialog";
import Link from "next/link";
import type { AdminApprenant } from "@/data/admin/mock-data";
import { toTelHref } from "@/lib/dashboard/export";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

interface ApprenantDetailSheetProps {
  apprenant: AdminApprenant | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApprenantDetailSheet({
  apprenant,
  open,
  onOpenChange,
}: ApprenantDetailSheetProps) {
  if (!apprenant) return null;

  const waMessage = `Bonjour ${apprenant.name.split(" ")[0]},\n\nCMC Formation — suivi de votre formation « ${apprenant.formation} ».\n\nProgression : ${apprenant.progress}%\n\n— ${siteConfig.name}`;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="max-w-md">
        <SheetTitle className="pr-10">{apprenant.name}</SheetTitle>
        <SheetDescription>Réf. {apprenant.id}</SheetDescription>

        <div className="space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-semibold">{apprenant.formation}</p>
              <p className="text-sm text-[#6B7280]">{apprenant.phone}</p>
            </div>
            <PaymentStatusBadge status={apprenant.paymentStatus} />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-[#6B7280]">Progression</span>
              <span className="font-bold text-[#1E3A5F]">{apprenant.progress}%</span>
            </div>
            <div className="h-3 rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1E3A5F] to-[#F97316]"
                style={{ width: `${apprenant.progress}%` }}
              />
            </div>
          </div>

          {apprenant.nextTranche && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
              Prochaine échéance : <strong>{apprenant.nextTranche}</strong>
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={toTelHref(apprenant.phone)}>
                <Phone className="h-4 w-4" />
                Appeler
              </a>
            </Button>
            <Button variant="whatsapp" size="sm" asChild>
              <a
                href={buildWhatsAppUrl(apprenant.phone, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>

          <RecordPaymentTrigger
            preselectedApprenantId={apprenant.id}
            label="Enregistrer un paiement"
            variant="accent"
          />

          {apprenant.progress >= 80 && (
            <IssueCertificateTrigger
              preselectedApprenantId={apprenant.id}
              label="Délivrer certificat"
              variant="outline"
            />
          )}

          <Button variant="outline" className="w-full" asChild>
            <Link href="/dashboard/certificats">Gérer les certificats</Link>
          </Button>

          {apprenant.paymentStatus === "retard" && (
            <Button variant="outline" className="w-full" asChild>
              <a href="/dashboard/paiements">
                <Wallet className="h-4 w-4" />
                Voir les relances
              </a>
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

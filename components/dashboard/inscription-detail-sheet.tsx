"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  XCircle,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { InscriptionStatusBadge } from "./status-badge";
import { useToast } from "./toast";
import type { AdminInscription, InscriptionStatus } from "@/data/admin/mock-data";
import { toTelHref } from "@/lib/dashboard/export";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

interface InscriptionDetailSheetProps {
  inscription: AdminInscription | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStatusChange?: (id: string, status: InscriptionStatus) => void;
}

export function InscriptionDetailSheet({
  inscription,
  open,
  onOpenChange,
  onStatusChange,
}: InscriptionDetailSheetProps) {
  const { toast } = useToast();

  if (!inscription) return null;

  function setStatus(status: InscriptionStatus) {
    onStatusChange?.(inscription!.id, status);
    toast({
      title: "Statut mis à jour",
      description: `${inscription!.name} → ${status.replace("_", " ")}`,
    });
  }

  function copyId() {
    navigator.clipboard.writeText(inscription!.id);
    toast({ title: "ID copié", description: inscription!.id });
  }

  const waMessage = `Bonjour ${inscription.name.split(" ")[0]},\n\nCMC Formation a bien reçu votre demande d'inscription pour « ${inscription.formation} » (réf. ${inscription.id}).\n\nNous vous recontacterons très prochainement.\n\n— ${siteConfig.name}`;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="max-w-md">
        <SheetTitle className="pr-10">Dossier {inscription.id}</SheetTitle>
        <SheetDescription>Détail de la demande d&apos;inscription</SheetDescription>

        <div className="space-y-6">
          <div>
            <p className="font-display text-xl font-bold">{inscription.name}</p>
            <p className="text-sm text-[#6B7280]">{inscription.city}</p>
            <div className="mt-3">
              <InscriptionStatusBadge status={inscription.status} />
            </div>
          </div>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-[#6B7280]">Formation</dt>
              <dd className="font-semibold">{inscription.formation}</dd>
            </div>
            <div>
              <dt className="text-[#6B7280]">Niveau</dt>
              <dd className="font-medium">{inscription.level}</dd>
            </div>
            <div>
              <dt className="text-[#6B7280]">Date</dt>
              <dd>{inscription.date}</dd>
            </div>
            {inscription.message && (
              <div>
                <dt className="text-[#6B7280]">Message</dt>
                <dd className="rounded-lg bg-[#F9FAFB] p-3 italic">{inscription.message}</dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={toTelHref(inscription.phone)}>
                <Phone className="h-4 w-4" />
                Appeler
              </a>
            </Button>
            {inscription.email && (
              <Button variant="outline" size="sm" asChild>
                <a href={`mailto:${inscription.email}`}>
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </Button>
            )}
            <Button variant="whatsapp" size="sm" asChild>
              <a
                href={buildWhatsAppUrl(inscription.phone, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6B7280]">
              Changer le statut
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStatus("en_cours")}
              >
                <Clock className="h-4 w-4" />
                En cours
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStatus("valide")}
              >
                <CheckCircle2 className="h-4 w-4" />
                Valider
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600"
                onClick={() => setStatus("refuse")}
              >
                <XCircle className="h-4 w-4" />
                Refuser
              </Button>
              <Button variant="ghost" size="sm" onClick={copyId}>
                Copier ID
              </Button>
            </div>
          </div>

          {inscription.status === "valide" && (
            <Button variant="accent" className="w-full" asChild>
              <Link href="/dashboard/paiements">Enregistrer un paiement</Link>
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

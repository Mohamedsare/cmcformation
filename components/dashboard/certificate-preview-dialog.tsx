"use client";

import { Download, MessageCircle, Printer } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CertificateDocument } from "./certificate-document";
import type { CertificateData } from "@/lib/certificate";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";
import { apprenants } from "@/data/admin/mock-data";

interface CertificatePreviewDialogProps {
  certificate: CertificateData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CertificatePreviewDialog({
  certificate,
  open,
  onOpenChange,
}: CertificatePreviewDialogProps) {
  if (!certificate) return null;

  const learner = apprenants.find((a) => a.id === certificate.apprenantId);

  function handlePrint() {
    window.print();
  }

  function handleWhatsApp() {
    if (!learner) return;
    const msg = `Félicitations ${certificate!.apprenantName} !\n\nVotre certificat CMC Formation est prêt.\n\n📜 N° ${certificate!.certificateNumber}\n🔐 Code : ${certificate!.verificationCode}\n📚 ${certificate!.formation}\n\n— ${siteConfig.name}`;
    window.open(buildWhatsAppUrl(learner.phone, msg), "_blank");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[95vh] max-w-5xl overflow-y-auto border-0 p-0 sm:max-w-5xl">
        <DialogHeader className="sticky top-0 z-10 border-b bg-white/95 px-4 py-4 backdrop-blur sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <DialogTitle>Certificat {certificate.certificateNumber}</DialogTitle>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4" />
                Imprimer
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Download className="h-4 w-4" />
                PDF
              </Button>
              {learner && (
                <Button variant="whatsapp" size="sm" onClick={handleWhatsApp}>
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>
        <div className="certificate-print-wrapper bg-[#e5e7eb] p-4 sm:p-8">
          <CertificateDocument certificate={certificate} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

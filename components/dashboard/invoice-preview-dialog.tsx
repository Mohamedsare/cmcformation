"use client";

import { Printer, Download, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InvoiceDocument } from "./invoice-document";
import type { InvoiceData } from "@/lib/invoice";
import { formatFCFA } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

interface InvoicePreviewDialogProps {
  invoice: InvoiceData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InvoicePreviewDialog({
  invoice,
  open,
  onOpenChange,
}: InvoicePreviewDialogProps) {
  if (!invoice) return null;

  function handlePrint() {
    window.print();
  }

  function handleWhatsApp() {
    const message = `Bonjour,\n\nVeuillez trouver ci-joint les détails de votre facture CMC Formation.\n\n📄 ${invoice!.invoiceNumber}\n💰 ${formatFCFA(invoice!.total)}\n\n— ${siteConfig.name}`;
    window.open(buildWhatsAppUrl(invoice!.client.phone, message), "_blank");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[95vh] max-w-4xl overflow-y-auto border-0 p-0 sm:max-w-4xl">
        <DialogHeader className="sticky top-0 z-10 border-b bg-white/95 px-4 py-4 backdrop-blur sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <DialogTitle>Facture {invoice.invoiceNumber}</DialogTitle>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4" />
                Imprimer
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Download className="h-4 w-4" />
                PDF
              </Button>
              <Button variant="whatsapp" size="sm" onClick={handleWhatsApp}>
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </div>
        </DialogHeader>
        <div className="invoice-print-wrapper bg-[#e5e7eb] p-4 sm:p-8">
          <InvoiceDocument invoice={invoice} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useRef, useState, useEffect } from "react";
import {
  CheckCircle2,
  Plus,
  Printer,
  Download,
  MessageCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InvoiceDocument } from "./invoice-document";
import {
  buildInvoiceFromPayment,
  PAYMENT_METHOD_LABELS,
  type InvoiceData,
  type PaymentMethod,
  type RecordPaymentInput,
} from "@/lib/invoice";
import { apprenants, type AdminPayment } from "@/data/admin/mock-data";
import { siteConfig } from "@/data/site";
import { formatFCFA } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const TRANCHES = [
  "Tranche 1/4",
  "Tranche 2/4",
  "Tranche 3/4",
  "Tranche 4/4",
  "Tranche 1/3",
  "Tranche 2/3",
  "Tranche 3/3",
  "Frais d'inscription",
];

interface RecordPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedApprenantId?: string;
  defaultAmount?: number;
  defaultTranche?: string;
  onPaymentRecorded?: (payment: AdminPayment, invoice: InvoiceData) => void;
}

export function RecordPaymentDialog({
  open,
  onOpenChange,
  preselectedApprenantId,
  defaultAmount,
  defaultTranche,
  onPaymentRecorded,
}: RecordPaymentDialogProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  const [apprenantId, setApprenantId] = useState(preselectedApprenantId ?? "");

  useEffect(() => {
    if (!open) return;
    if (preselectedApprenantId) setApprenantId(preselectedApprenantId);
    if (defaultAmount) setAmount(String(defaultAmount));
    if (defaultTranche) setTranche(defaultTranche);
  }, [preselectedApprenantId, defaultAmount, defaultTranche, open]);
  const [amount, setAmount] = useState("");
  const [tranche, setTranche] = useState("Tranche 1/4");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("especes");
  const [paymentDate, setPaymentDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [notes, setNotes] = useState("");

  const selected = apprenants.find((a) => a.id === apprenantId);

  function resetForm() {
    setStep("form");
    setInvoice(null);
    setAmount("");
    setTranche("Tranche 1/4");
    setPaymentMethod("especes");
    setPaymentDate(new Date().toISOString().slice(0, 10));
    setNotes("");
    if (!preselectedApprenantId) setApprenantId("");
  }

  function handleOpenChange(next: boolean) {
    if (!next) resetForm();
    onOpenChange(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !amount) return;

    const input: RecordPaymentInput = {
      apprenantId: selected.id,
      apprenantName: selected.name,
      phone: selected.phone,
      formation: selected.formation,
      amount: Number(amount),
      tranche,
      paymentMethod,
      paymentDate,
      notes: notes || undefined,
    };

    const generated = buildInvoiceFromPayment(input);
    setInvoice(generated);
    setStep("success");

    const payment: AdminPayment = {
      id: generated.paymentId,
      apprenant: selected.name,
      formation: selected.formation,
      amount: Number(amount),
      tranche,
      status: "paye",
      date: paymentDate,
    };
    onPaymentRecorded?.(payment, generated);
  }

  function handlePrint() {
    window.print();
  }

  function handleWhatsApp() {
    if (!invoice || !selected) return;
    const message = `Bonjour ${selected.name.split(" ")[0]},\n\nCMC Formation vous confirme la réception de votre paiement.\n\n📄 Facture : ${invoice.invoiceNumber}\n💰 Montant : ${formatFCFA(invoice.total)}\n📚 Formation : ${invoice.formation}\n📅 Date : ${invoice.paymentDate}\n\nMerci pour votre confiance.\n— ${siteConfig.name}`;
    const url = buildWhatsAppUrl(selected.phone, message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={
          step === "success"
            ? "max-h-[95vh] max-w-4xl overflow-y-auto border-0 p-0 sm:max-w-4xl"
            : "max-w-lg"
        }
      >
        {step === "form" ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E3A5F]/10">
                  <Plus className="h-5 w-5 text-[#1E3A5F]" />
                </span>
                Enregistrer un paiement
              </DialogTitle>
              <DialogDescription>
                Saisissez les informations — une facture officielle sera générée
                automatiquement.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apprenant">Apprenant</Label>
                <Select
                  value={apprenantId}
                  onValueChange={setApprenantId}
                  required
                >
                  <SelectTrigger id="apprenant">
                    <SelectValue placeholder="Sélectionner un apprenant" />
                  </SelectTrigger>
                  <SelectContent>
                    {apprenants.map((a) => (
                      <SelectItem key={a.id} value={a.id}>
                        {a.name} — {a.formation}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selected && (
                <div className="rounded-xl border border-[#1E3A5F]/15 bg-[#1E3A5F]/5 p-3 text-sm">
                  <p className="font-semibold">{selected.name}</p>
                  <p className="text-[#6B7280]">{selected.phone}</p>
                  <p className="text-xs text-[#6B7280]">{selected.formation}</p>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="amount">Montant (FCFA)</Label>
                  <Input
                    id="amount"
                    type="number"
                    min={1}
                    step={1000}
                    placeholder="125000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tranche">Tranche</Label>
                  <Select value={tranche} onValueChange={setTranche}>
                    <SelectTrigger id="tranche">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TRANCHES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="method">Mode de paiement</Label>
                  <Select
                    value={paymentMethod}
                    onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                  >
                    <SelectTrigger id="method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map(
                        (key) => (
                          <SelectItem key={key} value={key}>
                            {PAYMENT_METHOD_LABELS[key]}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date du paiement</Label>
                  <Input
                    id="date"
                    type="date"
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Note (optionnel)</Label>
                <Input
                  id="notes"
                  placeholder="Ex. reçu en main propre au secrétariat"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {amount && (
                <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">
                  Total à facturer : {formatFCFA(Number(amount))}
                </p>
              )}

              <div className="flex gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleOpenChange(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  variant="accent"
                  className="flex-1"
                  disabled={!apprenantId || !amount}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Valider & générer facture
                </Button>
              </div>
            </form>
          </>
        ) : (
          invoice && (
            <div className="flex flex-col">
              <div className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 px-4 py-4 backdrop-blur-lg sm:px-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-[#111827]">
                        Paiement enregistré
                      </p>
                      <p className="text-sm text-[#6B7280]">
                        Facture {invoice.invoiceNumber} prête
                      </p>
                    </div>
                  </div>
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
                    <Button
                      variant="accent"
                      size="sm"
                      onClick={() => handleOpenChange(false)}
                    >
                      Terminer
                    </Button>
                  </div>
                </div>
              </div>

              <div ref={printRef} className="invoice-print-wrapper bg-[#e5e7eb] p-4 sm:p-8">
                <InvoiceDocument invoice={invoice} />
              </div>

              <p className="border-t border-gray-100 px-6 py-3 text-center text-xs text-[#6B7280]">
                Utilisez <strong>Imprimer</strong> puis « Enregistrer en PDF » pour
                archiver le document.
              </p>
            </div>
          )
        )}
      </DialogContent>
    </Dialog>
  );
}

export function RecordPaymentTrigger({
  preselectedApprenantId,
  defaultAmount,
  defaultTranche,
  onPaymentRecorded,
  variant = "accent",
  size = "default",
  label = "Enregistrer un paiement",
}: {
  preselectedApprenantId?: string;
  defaultAmount?: number;
  defaultTranche?: string;
  onPaymentRecorded?: (payment: AdminPayment, invoice: InvoiceData) => void;
  variant?: "default" | "accent" | "outline";
  size?: "default" | "sm";
  label?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant={variant} size={size} onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4" />
        {label}
      </Button>
      <RecordPaymentDialog
        open={open}
        onOpenChange={setOpen}
        preselectedApprenantId={preselectedApprenantId}
        defaultAmount={defaultAmount}
        defaultTranche={defaultTranche}
        onPaymentRecorded={onPaymentRecorded}
      />
    </>
  );
}

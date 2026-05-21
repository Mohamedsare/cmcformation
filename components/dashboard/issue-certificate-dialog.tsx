"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, Printer, Download, MessageCircle } from "lucide-react";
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
import { CertificateDocument } from "./certificate-document";
import {
  buildCertificate,
  MENTION_OPTIONS,
  type CertificateData,
  type CertificateMention,
  type IssueCertificateInput,
} from "@/lib/certificate";
import { apprenants, type AdminCertificate } from "@/data/admin/mock-data";
import { formations } from "@/data/formations";
import { useToast } from "./toast";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

interface IssueCertificateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedApprenantId?: string;
  onIssued?: (cert: AdminCertificate, data: CertificateData) => void;
}

export function IssueCertificateDialog({
  open,
  onOpenChange,
  preselectedApprenantId,
  onIssued,
}: IssueCertificateDialogProps) {
  const { toast } = useToast();
  const [step, setStep] = useState<"form" | "success">("form");
  const [certData, setCertData] = useState<CertificateData | null>(null);

  const [apprenantId, setApprenantId] = useState(preselectedApprenantId ?? "");
  const [mention, setMention] = useState<CertificateMention>("Bien");
  const [sessionStart, setSessionStart] = useState("2025-09-01");
  const [sessionEnd, setSessionEnd] = useState(new Date().toISOString().slice(0, 10));
  const [duration, setDuration] = useState("6 mois");
  const [level, setLevel] = useState("BAC");
  const [notes, setNotes] = useState("");

  const selected = apprenants.find((a) => a.id === apprenantId);
  const formationMeta = formations.find(
    (f) => f.name === selected?.formation || selected?.formation.includes(f.name.slice(0, 12))
  );

  useEffect(() => {
    if (!open) return;
    if (preselectedApprenantId) setApprenantId(preselectedApprenantId);
  }, [open, preselectedApprenantId]);

  useEffect(() => {
    if (!selected) return;
    setLevel(selected.level ?? "BAC");
    if (selected.sessionStart) setSessionStart(selected.sessionStart);
    if (selected.sessionEnd) setSessionEnd(selected.sessionEnd);
    const f = formations.find((x) =>
      selected.formation.toLowerCase().includes(x.name.toLowerCase().slice(0, 8))
    );
    if (f) setDuration(f.duration);
  }, [selected?.id]);

  function reset() {
    setStep("form");
    setCertData(null);
    if (!preselectedApprenantId) setApprenantId("");
    setMention("Bien");
    setNotes("");
  }

  function handleOpenChange(next: boolean) {
    if (!next) reset();
    onOpenChange(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;

    const domain =
      selected.domain ?? formationMeta?.domain ?? "Formation professionnelle";

    const input: IssueCertificateInput = {
      apprenantId: selected.id,
      apprenantName: selected.name,
      formation: selected.formation,
      domain,
      level,
      mention,
      sessionStart,
      sessionEnd,
      duration,
      progressAtIssue: selected.progress,
      notes: notes || undefined,
    };

    const built = buildCertificate(input);
    setCertData(built);
    setStep("success");

    const record: AdminCertificate = {
      id: built.id,
      certificateNumber: built.certificateNumber,
      verificationCode: built.verificationCode,
      apprenantId: built.apprenantId,
      apprenantName: built.apprenantName,
      formation: built.formation,
      domain: built.domain,
      level: built.level,
      mention: built.mention,
      status: "issued",
      sessionStart: built.sessionStart,
      sessionEnd: built.sessionEnd,
      issueDate: built.issueDate,
      duration: built.duration,
      issuedBy: built.issuedBy,
      progressAtIssue: built.progressAtIssue,
      notes: built.notes,
    };
    onIssued?.(record, built);
    toast({
      title: "Certificat délivré",
      description: `${built.certificateNumber} — ${selected.name}`,
    });
  }

  const eligibleLearners = apprenants.filter((a) => a.progress >= 80);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={
          step === "success"
            ? "max-h-[95vh] max-w-5xl overflow-y-auto border-0 p-0 sm:max-w-5xl"
            : "max-w-lg"
        }
      >
        {step === "form" ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#C9A227]" />
                Délivrer un certificat
              </DialogTitle>
              <DialogDescription>
                Sélectionnez un apprenant ayant terminé sa formation (progression ≥ 80%).
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Apprenant</Label>
                <Select value={apprenantId} onValueChange={setApprenantId} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir un apprenant" />
                  </SelectTrigger>
                  <SelectContent>
                    {eligibleLearners.map((a) => (
                      <SelectItem key={a.id} value={a.id}>
                        {a.name} — {a.formation} ({a.progress}%)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selected && (
                <div className="rounded-xl border border-[#C9A227]/30 bg-amber-50/50 p-3 text-sm">
                  <p className="font-semibold">{selected.formation}</p>
                  <p className="text-[#6B7280]">Progression : {selected.progress}%</p>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Mention</Label>
                  <Select
                    value={mention}
                    onValueChange={(v) => setMention(v as CertificateMention)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MENTION_OPTIONS.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Niveau</Label>
                  <Input value={level} onChange={(e) => setLevel(e.target.value)} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Début session</Label>
                  <Input
                    type="date"
                    value={sessionStart}
                    onChange={(e) => setSessionStart(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fin session</Label>
                  <Input
                    type="date"
                    value={sessionEnd}
                    onChange={(e) => setSessionEnd(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Durée de formation</Label>
                <Input
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="6 mois"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Note interne (optionnel)</Label>
                <Input value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" className="flex-1" onClick={() => handleOpenChange(false)}>
                  Annuler
                </Button>
                <Button
                  type="submit"
                  variant="accent"
                  className="flex-1"
                  disabled={!apprenantId || !selected}
                >
                  Générer le certificat
                </Button>
              </div>
            </form>
          </>
        ) : (
          certData && (
            <div>
              <div className="sticky top-0 z-10 border-b bg-white px-4 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    <div>
                      <p className="font-bold">Certificat délivré</p>
                      <p className="text-sm text-[#6B7280]">{certData.certificateNumber}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => window.print()}>
                      <Printer className="h-4 w-4" />
                      Imprimer
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => window.print()}>
                      <Download className="h-4 w-4" />
                      PDF
                    </Button>
                    {selected && (
                      <Button
                        variant="whatsapp"
                        size="sm"
                        onClick={() =>
                          window.open(
                            buildWhatsAppUrl(
                              selected.phone,
                              `Félicitations ! Votre certificat ${certData.certificateNumber} est prêt. Code : ${certData.verificationCode} — ${siteConfig.name}`
                            ),
                            "_blank"
                          )
                        }
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="accent" size="sm" onClick={() => handleOpenChange(false)}>
                      Terminer
                    </Button>
                  </div>
                </div>
              </div>
              <div className="certificate-print-wrapper bg-[#e5e7eb] p-4 sm:p-8">
                <CertificateDocument certificate={certData} />
              </div>
            </div>
          )
        )}
      </DialogContent>
    </Dialog>
  );
}

export function IssueCertificateTrigger({
  preselectedApprenantId,
  onIssued,
  label = "Délivrer un certificat",
  variant = "accent",
  size = "default",
}: {
  preselectedApprenantId?: string;
  onIssued?: (cert: AdminCertificate, data: CertificateData) => void;
  label?: string;
  variant?: "default" | "accent" | "outline";
  size?: "default" | "sm";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} size={size} onClick={() => setOpen(true)}>
        <Award className="h-4 w-4" />
        {label}
      </Button>
      <IssueCertificateDialog
        open={open}
        onOpenChange={setOpen}
        preselectedApprenantId={preselectedApprenantId}
        onIssued={onIssued}
      />
    </>
  );
}

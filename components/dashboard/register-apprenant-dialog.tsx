"use client";

import { useEffect, useState } from "react";
import { UserPlus, CheckCircle2 } from "lucide-react";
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
import { formations as defaultFormations, type Formation } from "@/data/formations";
import { loadFormationCatalog } from "@/lib/formation-catalog/storage";
import { useToast } from "./toast";
import type { AdminApprenant, AdminInscription } from "@/data/admin/mock-data";
const LEVELS = ["BEPC", "BAC", "BAC+2", "Licence", "Master", "Autre"];

export interface RegisterApprenantInput {
  name: string;
  phone: string;
  email?: string;
  city: string;
  formation: string;
  domain: string;
  level: string;
  sessionStart?: string;
  sessionEnd?: string;
  notes?: string;
}

interface RegisterApprenantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRegistered?: (apprenant: AdminApprenant, inscription: AdminInscription) => void;
}

function generateId(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export function RegisterApprenantDialog({
  open,
  onOpenChange,
  onRegistered,
}: RegisterApprenantDialogProps) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Koudougou");
  const [formationSlug, setFormationSlug] = useState("");
  const [level, setLevel] = useState("BAC");
  const [sessionStart, setSessionStart] = useState("");
  const [sessionEnd, setSessionEnd] = useState("");
  const [notes, setNotes] = useState("");
  const [recordPayment, setRecordPayment] = useState(false);
  const [catalogFormations, setCatalogFormations] =
    useState<Formation[]>(defaultFormations);

  useEffect(() => {
    if (open) {
      setCatalogFormations(loadFormationCatalog().formations);
    }
  }, [open]);

  const formation = catalogFormations.find((f) => f.slug === formationSlug);

  function reset() {
    setName("");
    setPhone("");
    setEmail("");
    setCity("Koudougou");
    setFormationSlug("");
    setLevel("BAC");
    setSessionStart("");
    setSessionEnd("");
    setNotes("");
    setRecordPayment(false);
  }

  function handleOpenChange(next: boolean) {
    if (!next) reset();
    onOpenChange(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formation) return;

    const apprenantId = generateId("APP");
    const inscriptionId = generateId("INS");
    const today = new Date().toISOString().slice(0, 10);

    const inscription: AdminInscription = {
      id: inscriptionId,
      name,
      phone,
      email: email || undefined,
      city,
      formation: formation.name,
      level,
      status: "valide",
      date: today,
      message: notes ? `[Inscription manuelle] ${notes}` : "Inscription manuelle — secrétariat",
    };

    const apprenant: AdminApprenant = {
      id: apprenantId,
      name,
      phone,
      email: email || undefined,
      city,
      level,
      formation: formation.name,
      domain: formation.domain,
      progress: 0,
      paymentStatus: recordPayment ? "paye" : "en_attente",
      nextTranche: recordPayment ? undefined : "Tranche 1/4 — à définir",
      sessionStart: sessionStart || undefined,
      sessionEnd: sessionEnd || undefined,
    };

    onRegistered?.(apprenant, inscription);
    toast({
      title: "Apprenant inscrit",
      description: `${name} — ${formation.name}`,
    });
    handleOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-[#1E3A5F]" />
            Inscription manuelle
          </DialogTitle>
          <DialogDescription>
            Enregistrez un apprenant directement au centre — dossier validé automatiquement.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="reg-name">Nom complet *</Label>
            <Input
              id="reg-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nom et prénom"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="reg-phone">Téléphone *</Label>
              <Input
                id="reg-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+226 70 00 00 00"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-email">Email</Label>
              <Input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="reg-city">Ville *</Label>
              <Input
                id="reg-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Niveau *</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LEVELS.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Formation *</Label>
            <Select value={formationSlug} onValueChange={setFormationSlug} required>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une formation" />
              </SelectTrigger>
              <SelectContent>
                {catalogFormations.map((f) => (
                  <SelectItem key={f.slug} value={f.slug}>
                    {f.name} — {f.domain}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formation && (
            <div className="rounded-xl border border-[#1E3A5F]/15 bg-[#1E3A5F]/5 p-3 text-sm">
              <p className="font-semibold text-[#1E3A5F]">{formation.name}</p>
              <p className="text-[#6B7280]">
                Durée : {formation.duration} · Domaine : {formation.domain}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Frais inscription : {formation.inscription.toLocaleString("fr-FR")} FCFA
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Début session</Label>
              <Input
                type="date"
                value={sessionStart}
                onChange={(e) => setSessionStart(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Fin prévue</Label>
              <Input
                type="date"
                value={sessionEnd}
                onChange={(e) => setSessionEnd(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Notes internes</Label>
            <Input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex. inscription sur place au secrétariat"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-3">
            <input
              type="checkbox"
              checked={recordPayment}
              onChange={(e) => setRecordPayment(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm">
              1ère tranche déjà payée (statut paiement : payé)
            </span>
          </label>

          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={() => handleOpenChange(false)}>
              Annuler
            </Button>
            <Button
              type="submit"
              variant="accent"
              className="flex-1"
              disabled={!name || !phone || !formationSlug}
            >
              <CheckCircle2 className="h-4 w-4" />
              Inscrire l&apos;apprenant
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function RegisterApprenantTrigger({
  onRegistered,
  label = "Inscrire un apprenant",
  variant = "accent",
  size = "default",
}: {
  onRegistered?: (apprenant: AdminApprenant, inscription: AdminInscription) => void;
  label?: string;
  variant?: "default" | "accent" | "outline";
  size?: "default" | "sm";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} size={size} onClick={() => setOpen(true)}>
        <UserPlus className="h-4 w-4" />
        {label}
      </Button>
      <RegisterApprenantDialog
        open={open}
        onOpenChange={setOpen}
        onRegistered={onRegistered}
      />
    </>
  );
}

"use client";

import { Copy, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/auth/staff-account-utils";
import { useToast } from "./toast";

interface StaffCredentialsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  email: string;
  password: string;
  loginUrl?: string;
}

export function StaffCredentialsDialog({
  open,
  onOpenChange,
  name,
  email,
  password,
  loginUrl,
}: StaffCredentialsDialogProps) {
  const { toast } = useToast();
  const url =
    loginUrl ??
    (typeof window !== "undefined"
      ? `${window.location.origin}/dashboard/connexion`
      : "/dashboard/connexion");

  const block = `CMC Formation — Accès tableau de bord

Nom : ${name}
Courriel : ${email}
Mot de passe : ${password}
Connexion : ${url}

Conservez ces informations en lieu sûr.`;

  async function copyAll() {
    const ok = await copyToClipboard(block);
    toast({
      title: ok ? "Identifiants copiés" : "Copie impossible",
      description: ok ? "Collez-les dans un message sécurisé." : undefined,
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Identifiants de connexion
          </DialogTitle>
          <DialogDescription>
            Transmettez ces informations à <strong>{name}</strong>. Elles ne seront plus
            affichées en clair après fermeture.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 rounded-xl border border-[#1E3A5F]/15 bg-[#1E3A5F]/5 p-4 font-mono text-sm">
          <div>
            <p className="text-[10px] font-semibold uppercase text-[#6B7280]">Courriel</p>
            <p className="break-all text-[#111827]">{email}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase text-[#6B7280]">
              Mot de passe
            </p>
            <p className="text-[#111827]">{password}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase text-[#6B7280]">Page</p>
            <p className="break-all text-xs text-[#1E3A5F]">{url}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" className="gap-2" onClick={copyAll}>
            <Copy className="h-4 w-4" />
            Copier tout
          </Button>
          <Button type="button" variant="accent" onClick={() => onOpenChange(false)}>
            J&apos;ai transmis les identifiants
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

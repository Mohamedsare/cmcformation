"use client";

import { useEffect, useState } from "react";
import { KeyRound, RefreshCw } from "lucide-react";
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
import {
  PRESET_PERMISSIONS,
  type StaffRolePreset,
} from "@/lib/auth/permissions";
import { resolvePermissions } from "@/lib/auth/roles-storage";
import { generateStaffPassword } from "@/lib/auth/staff-account-utils";
import type { StaffMemberRecord } from "@/lib/auth/roles-storage";

const PRESET_LABELS: Record<Exclude<StaffRolePreset, "custom">, string> = {
  secretaire: "Secrétaire",
  gerante: "Gérante du centre",
};

const PRESET_JOBS: Record<Exclude<StaffRolePreset, "custom">, string> = {
  secretaire: "Secrétaire",
  gerante: "Gérante du centre",
};

export type StaffAccountFormData = {
  name: string;
  email: string;
  password: string;
  jobTitle: string;
  preset: StaffRolePreset;
  active: boolean;
};

interface StaffAccountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  member?: StaffMemberRecord | null;
  onSubmit: (data: StaffAccountFormData) => void;
}

export function StaffAccountDialog({
  open,
  onOpenChange,
  mode,
  member,
  onSubmit,
}: StaffAccountDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [preset, setPreset] = useState<StaffRolePreset>("secretaire");
  const [active, setActive] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && member) {
      setName(member.name);
      setEmail(member.email);
      setPassword(member.password);
      setJobTitle(member.jobTitle);
      setPreset(member.preset);
      setActive(member.active);
      setShowPassword(false);
    } else {
      setName("");
      setEmail("");
      setPassword(generateStaffPassword());
      setJobTitle(PRESET_JOBS.secretaire);
      setPreset("secretaire");
      setActive(true);
      setShowPassword(true);
    }
  }, [open, mode, member]);

  function handlePresetChange(p: StaffRolePreset) {
    setPreset(p);
    if (p === "secretaire" || p === "gerante") {
      setJobTitle(PRESET_JOBS[p]);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim(),
      jobTitle: jobTitle.trim(),
      preset,
      active,
    });
  }

  const presetHint =
    preset !== "custom"
      ? `${PRESET_PERMISSIONS[preset].length} permissions du modèle ${PRESET_LABELS[preset]}`
      : "Permissions personnalisées après création";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Créer un compte équipe" : "Modifier le compte"}
          </DialogTitle>
          <DialogDescription>
            Compte secrétaire ou gérante — remettez les identifiants de connexion en main
            propre.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Rôle *</Label>
            <Select
              value={preset}
              onValueChange={(v) => handlePresetChange(v as StaffRolePreset)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="secretaire">{PRESET_LABELS.secretaire}</SelectItem>
                <SelectItem value="gerante">{PRESET_LABELS.gerante}</SelectItem>
                {mode === "edit" && member?.preset === "custom" && (
                  <SelectItem value="custom">Personnalisé</SelectItem>
                )}
              </SelectContent>
            </Select>
            <p className="text-xs text-[#6B7280]">{presetHint}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="staff-name">Nom complet *</Label>
              <Input
                id="staff-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aminata Traoré"
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="staff-email">Courriel de connexion *</Label>
              <Input
                id="staff-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom@cmcformation.bf"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staff-job">Fonction affichée</Label>
              <Input
                id="staff-job"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staff-pwd">Mot de passe *</Label>
              <div className="flex gap-2">
                <Input
                  id="staff-pwd"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="font-mono text-sm"
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  title="Générer un mot de passe"
                  onClick={() => {
                    setPassword(generateStaffPassword());
                    setShowPassword(true);
                  }}
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
              <button
                type="button"
                className="text-xs text-[#1E3A5F] hover:underline"
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? "Masquer" : "Afficher"} le mot de passe
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="h-4 w-4 rounded"
            />
            Compte actif (peut se connecter)
          </label>

          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button type="submit" variant="accent" className="gap-1.5">
              <KeyRound className="h-4 w-4" />
              {mode === "create" ? "Créer le compte" : "Enregistrer"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function buildStaffFromForm(
  data: StaffAccountFormData,
  existing?: StaffMemberRecord
): Omit<StaffMemberRecord, "id"> {
  const permissions =
    data.preset === "custom" && existing
      ? existing.permissions
      : resolvePermissions(
          data.preset === "custom" ? "secretaire" : data.preset,
          []
        );

  return {
    email: data.email,
    password: data.password,
    name: data.name,
    jobTitle: data.jobTitle,
    preset: data.preset === "custom" ? existing?.preset ?? "secretaire" : data.preset,
    permissions,
    active: data.active,
  };
}

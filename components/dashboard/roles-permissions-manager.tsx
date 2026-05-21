"use client";

import { useEffect, useState } from "react";
import {
  Check,
  KeyRound,
  Plus,
  RotateCcw,
  Save,
  Shield,
  Trash2,
  UserCog,
  UserMinus,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "./toast";
import {
  StaffAccountDialog,
  buildStaffFromForm,
  type StaffAccountFormData,
} from "./staff-account-dialog";
import { StaffCredentialsDialog } from "./staff-credentials-dialog";
import {
  ALL_PERMISSION_IDS,
  PERMISSION_GROUPS,
  PRESET_PERMISSIONS,
  type PermissionId,
  type StaffRolePreset,
} from "@/lib/auth/permissions";
import {
  createStaffMember,
  deleteStaffMember,
  getStaffMembers,
  isEmailTaken,
  resetStaffMembersToDefaults,
  resolvePermissions,
  setStaffActive,
  updateStaffMember,
  type StaffMemberRecord,
} from "@/lib/auth/roles-storage";
import { generateStaffPassword } from "@/lib/auth/staff-account-utils";
import { cn } from "@/lib/utils";

const PRESET_LABELS: Record<StaffRolePreset, string> = {
  secretaire: "Secrétaire",
  gerante: "Gérante",
  custom: "Personnalisé",
};

export function RolesPermissionsManager() {
  const { toast } = useToast();
  const [members, setMembers] = useState<StaffMemberRecord[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [draft, setDraft] = useState<StaffMemberRecord | null>(null);
  const [accountDialogOpen, setAccountDialogOpen] = useState(false);
  const [accountDialogMode, setAccountDialogMode] = useState<"create" | "edit">("create");
  const [editAccountTarget, setEditAccountTarget] = useState<StaffMemberRecord | null>(
    null
  );
  const [credentials, setCredentials] = useState<{
    name: string;
    email: string;
    password: string;
  } | null>(null);

  function reload() {
    const loaded = getStaffMembers();
    setMembers(loaded);
    return loaded;
  }

  useEffect(() => {
    const loaded = reload();
    if (loaded[0]) {
      setSelectedId(loaded[0].id);
      setDraft({ ...loaded[0], permissions: [...loaded[0].permissions] });
    }
  }, []);

  const selected = draft ?? members.find((m) => m.id === selectedId);

  function selectMember(id: string) {
    const member = members.find((m) => m.id === id);
    if (!member) return;
    setSelectedId(id);
    setDraft({ ...member, permissions: [...member.permissions] });
  }

  function openCreateAccount() {
    setAccountDialogMode("create");
    setEditAccountTarget(null);
    setAccountDialogOpen(true);
  }

  function openEditAccount(m: StaffMemberRecord) {
    setAccountDialogMode("edit");
    setEditAccountTarget(m);
    setAccountDialogOpen(true);
  }

  function handleAccountSubmit(data: StaffAccountFormData) {
    if (accountDialogMode === "create") {
      const built = buildStaffFromForm(data);
      const { members: next, error } = createStaffMember(built);
      if (error) {
        toast({ title: error });
        return;
      }
      setMembers(next);
      setAccountDialogOpen(false);
      const created = next.find((m) => m.email === data.email);
      if (created) selectMember(created.id);
      setCredentials({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      toast({ title: "Compte créé", description: data.name });
      return;
    }

    if (!editAccountTarget) return;
    if (isEmailTaken(data.email, editAccountTarget.id)) {
      toast({ title: "Ce courriel est déjà utilisé" });
      return;
    }
    const built = buildStaffFromForm(data, editAccountTarget);
    const updated = updateStaffMember(editAccountTarget.id, built);
    setMembers(updated);
    setAccountDialogOpen(false);
    selectMember(editAccountTarget.id);
    if (data.password !== editAccountTarget.password) {
      setCredentials({
        name: data.name,
        email: data.email,
        password: data.password,
      });
    }
    toast({ title: "Compte mis à jour", description: data.name });
  }

  function toggleActive(m: StaffMemberRecord) {
    const updated = setStaffActive(m.id, !m.active);
    setMembers(updated);
    if (selectedId === m.id && draft) {
      setDraft({ ...draft, active: !m.active });
    }
    toast({
      title: m.active ? "Compte désactivé" : "Compte réactivé",
      description: m.name,
    });
  }

  function handleDelete(m: StaffMemberRecord) {
    if (
      !window.confirm(
        `Supprimer définitivement le compte de ${m.name} ? Cette action est irréversible.`
      )
    ) {
      return;
    }
    const updated = deleteStaffMember(m.id);
    setMembers(updated);
    if (updated[0]) {
      selectMember(updated[0].id);
    } else {
      setSelectedId("");
      setDraft(null);
    }
    toast({ title: "Compte supprimé", description: m.name });
  }

  function resetPassword() {
    if (!selected) return;
    const pwd = generateStaffPassword();
    const updated = updateStaffMember(selected.id, { password: pwd });
    setMembers(updated);
    setCredentials({
      name: selected.name,
      email: selected.email,
      password: pwd,
    });
    toast({ title: "Nouveau mot de passe généré" });
  }

  function applyPreset(preset: StaffRolePreset) {
    if (!draft) return;
    const permissions =
      preset === "custom"
        ? draft.permissions
        : resolvePermissions(preset, draft.permissions);
    setDraft({ ...draft, preset, permissions });
  }

  function togglePermission(id: PermissionId) {
    if (!draft) return;
    const has = draft.permissions.includes(id);
    const permissions = has
      ? draft.permissions.filter((p) => p !== id)
      : [...draft.permissions, id];
    setDraft({ ...draft, preset: "custom", permissions });
  }

  function toggleGroup(groupId: string, enable: boolean) {
    if (!draft) return;
    const group = PERMISSION_GROUPS.find((g) => g.id === groupId);
    if (!group) return;
    const ids = group.permissions.map((p) => p.id);
    let permissions = [...draft.permissions];
    if (enable) {
      ids.forEach((id) => {
        if (!permissions.includes(id)) permissions.push(id);
      });
    } else {
      permissions = permissions.filter((p) => !ids.includes(p));
    }
    setDraft({ ...draft, preset: "custom", permissions });
  }

  function selectAll() {
    if (!draft) return;
    setDraft({ ...draft, preset: "custom", permissions: [...ALL_PERMISSION_IDS] });
  }

  function clearStaffPermissions() {
    if (!draft) return;
    setDraft({ ...draft, preset: "custom", permissions: ["dashboard.view"] });
  }

  function handleSavePermissions() {
    if (!draft) return;
    if (isEmailTaken(draft.email, draft.id)) {
      toast({ title: "Ce courriel est déjà utilisé par un autre compte" });
      return;
    }
    const updated = updateStaffMember(draft.id, {
      name: draft.name,
      jobTitle: draft.jobTitle,
      email: draft.email,
      preset: draft.preset,
      permissions: draft.permissions,
      active: draft.active,
    });
    setMembers(updated);
    toast({
      title: "Permissions enregistrées",
      description: `${draft.name} — ${draft.permissions.length} droits actifs`,
    });
  }

  function handleResetDefaults() {
    if (
      !window.confirm(
        "Réinitialiser tous les comptes équipe aux modèles par défaut (secrétaire + gérante) ?"
      )
    ) {
      return;
    }
    const defaults = resetStaffMembersToDefaults();
    setMembers(defaults);
    if (defaults[0]) selectMember(defaults[0].id);
    toast({ title: "Comptes réinitialisés" });
  }

  return (
    <>
      <div className="mb-8 space-y-4 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[#111827]">
              Comptes secrétaire & gérante
            </h3>
            <p className="mt-1 text-sm text-[#6B7280]">
              Créez les accès, transmettez les identifiants, désactivez ou supprimez un compte.
            </p>
          </div>
          <Button variant="accent" className="gap-2 shrink-0" onClick={openCreateAccount}>
            <Plus className="h-4 w-4" />
            Nouveau compte
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-semibold uppercase text-[#6B7280]">
                <th className="pb-3 pr-4">Nom</th>
                <th className="pb-3 pr-4">Courriel</th>
                <th className="pb-3 pr-4">Rôle</th>
                <th className="pb-3 pr-4">Statut</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr
                  key={m.id}
                  className={cn(
                    "border-b border-gray-50",
                    selectedId === m.id && "bg-[#1E3A5F]/[0.04]"
                  )}
                >
                  <td className="py-3 pr-4 font-medium">{m.name}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{m.email}</td>
                  <td className="py-3 pr-4">{PRESET_LABELS[m.preset]}</td>
                  <td className="py-3 pr-4">
                    {m.active ? (
                      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                        Actif
                      </Badge>
                    ) : (
                      <Badge className="bg-gray-200 text-gray-700 hover:bg-gray-200">
                        Désactivé
                      </Badge>
                    )}
                  </td>
                  <td className="py-3">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => selectMember(m.id)}
                      >
                        Permissions
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        title="Modifier le compte"
                        onClick={() => openEditAccount(m)}
                      >
                        <UserCog className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        title={m.active ? "Désactiver" : "Réactiver"}
                        onClick={() => toggleActive(m)}
                      >
                        {m.active ? (
                          <UserMinus className="h-4 w-4 text-amber-600" />
                        ) : (
                          <UserPlus className="h-4 w-4 text-emerald-600" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-600"
                        title="Supprimer"
                        onClick={() => handleDelete(m)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button variant="outline" size="sm" className="gap-2" onClick={handleResetDefaults}>
          <RotateCcw className="h-4 w-4" />
          Réinitialiser les comptes démo
        </Button>
      </div>

      {!selected ? (
        <p className="text-sm text-[#6B7280]">
          Sélectionnez un compte pour gérer les permissions.
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
              Délégation des tâches
            </p>
            {members.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => selectMember(m.id)}
                className={cn(
                  "w-full rounded-xl border px-4 py-3 text-left transition-colors",
                  selectedId === m.id
                    ? "border-[#1E3A5F] bg-[#1E3A5F]/5"
                    : "border-gray-200 bg-white hover:bg-[#F9FAFB]",
                  !m.active && "opacity-60"
                )}
              >
                <p className="font-semibold text-[#111827]">{m.name}</p>
                <p className="text-xs text-[#6B7280]">{m.jobTitle}</p>
                <p className="mt-1 font-mono text-[10px] text-[#9CA3AF]">{m.email}</p>
              </button>
            ))}
          </div>

          <div className="space-y-6 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                  <UserCog className="h-5 w-5 text-[#1E3A5F]" />
                  Permissions — {selected.name}
                </h3>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Cochez chaque tâche autorisée pour ce compte.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={selectAll}>
                  Tout autoriser
                </Button>
                <Button variant="outline" size="sm" onClick={clearStaffPermissions}>
                  Minimum
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Nom affiché</label>
                <Input
                  value={selected.name}
                  onChange={(e) =>
                    setDraft({ ...(draft ?? selected), name: e.target.value })
                  }
                  className="h-11"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Fonction</label>
                <Input
                  value={selected.jobTitle}
                  onChange={(e) =>
                    setDraft({ ...(draft ?? selected), jobTitle: e.target.value })
                  }
                  className="h-11"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Courriel</label>
                <Input
                  value={selected.email}
                  onChange={(e) =>
                    setDraft({ ...(draft ?? selected), email: e.target.value })
                  }
                  className="h-11"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Modèle de rôle</label>
                <Select
                  value={selected.preset}
                  onValueChange={(v) => applyPreset(v as StaffRolePreset)}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(PRESET_LABELS) as StaffRolePreset[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {PRESET_LABELS[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="rounded-xl border border-[#1E3A5F]/15 bg-[#1E3A5F]/5 p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-[#1E3A5F]">
                    {selected.permissions.length} permission
                    {selected.permissions.length !== 1 ? "s" : ""} active
                    {!selected.active && (
                      <span className="ml-2 text-amber-700">(compte désactivé)</span>
                    )}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Mot de passe actuel enregistré (masqué). Utilisez « Régénérer » pour en
                    créer un nouveau.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={resetPassword}
                >
                  <KeyRound className="h-4 w-4" />
                  Régénérer MDP
                </Button>
              </div>
            </div>

            <div className="space-y-5">
              {PERMISSION_GROUPS.filter((g) => g.id !== "admin").map((group) => {
                const groupIds = group.permissions.map((p) => p.id);
                const allOn = groupIds.every((id) =>
                  selected.permissions.includes(id)
                );
                const someOn = groupIds.some((id) =>
                  selected.permissions.includes(id)
                );

                return (
                  <div
                    key={group.id}
                    className="rounded-xl border border-gray-100 bg-[#F9FAFB]/50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#111827]">{group.label}</p>
                        <p className="text-xs text-[#6B7280]">{group.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id, !allOn)}
                        className={cn(
                          "rounded-lg px-3 py-1.5 text-xs font-semibold",
                          allOn
                            ? "bg-[#1E3A5F] text-white"
                            : someOn
                              ? "bg-amber-100 text-amber-800"
                              : "bg-white ring-1 ring-gray-200 text-[#6B7280]"
                        )}
                      >
                        {allOn ? "Tout coché" : someOn ? "Partiel" : "Activer tout"}
                      </button>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {group.permissions.map((perm) => {
                        const checked = selected.permissions.includes(perm.id);
                        return (
                          <li key={perm.id}>
                            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-transparent bg-white p-3 transition-colors hover:border-gray-200">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => togglePermission(perm.id)}
                                className="mt-0.5 h-4 w-4 rounded border-gray-300"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2 text-sm font-medium text-[#111827]">
                                  {perm.label}
                                  {checked && (
                                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                                  )}
                                </span>
                                <span className="block text-xs text-[#6B7280]">
                                  {perm.description}
                                </span>
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              <div className="rounded-xl border border-amber-200/60 bg-amber-50/50 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-amber-900">
                  <Shield className="h-4 w-4" />
                  Administration (réservée)
                </p>
                <p className="mt-1 text-xs text-amber-800">
                  Paramètres du centre et gestion des comptes : administrateur principal
                  uniquement.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setDraft(null);
                  selectMember(selectedId);
                }}
              >
                Annuler
              </Button>
              <Button variant="accent" className="gap-2" onClick={handleSavePermissions}>
                <Save className="h-4 w-4" />
                Enregistrer les permissions
              </Button>
            </div>
          </div>
        </div>
      )}

      <StaffAccountDialog
        open={accountDialogOpen}
        onOpenChange={setAccountDialogOpen}
        mode={accountDialogMode}
        member={editAccountTarget}
        onSubmit={handleAccountSubmit}
      />

      {credentials && (
        <StaffCredentialsDialog
          open={!!credentials}
          onOpenChange={(open) => !open && setCredentials(null)}
          name={credentials.name}
          email={credentials.email}
          password={credentials.password}
        />
      )}
    </>
  );
}

"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { RolesPermissionsManager } from "@/components/dashboard/roles-permissions-manager";
import { useAuth } from "@/components/dashboard/auth-provider";

export default function RolesPage() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <DashboardShell
        title="Accès refusé"
        subtitle="Cette section est réservée à l'administrateur"
      >
        <p className="text-sm text-[#6B7280]">
          Contactez la direction pour modifier les rôles et permissions.
        </p>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title="Rôles & permissions"
      subtitle="Créez les comptes équipe, transmettez les identifiants et déléguez les tâches"
    >
      <RolesPermissionsManager />
    </DashboardShell>
  );
}

"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { SitePublicManager } from "@/components/dashboard/site-public-manager";
import { useAuth } from "@/components/dashboard/auth-provider";

export default function SitePublicPage() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <DashboardShell
        title="Accès refusé"
        subtitle="La gestion du site public est réservée à l'administrateur"
      >
        <p className="text-sm text-[#6B7280]">
          Contactez la direction pour accéder aux statistiques et paramètres du site.
        </p>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title="Site public"
      subtitle="Statistiques de visites en temps réel et gestion des contenus visibles sur le site"
    >
      <SitePublicManager />
    </DashboardShell>
  );
}

"use client";

import { DashboardShell } from "@/components/dashboard/shell";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { StaffDashboardOverview } from "@/components/dashboard/staff-dashboard-overview";
import { useAuth } from "@/components/dashboard/auth-provider";

export default function DashboardPage() {
  const { isAdmin, user } = useAuth();

  if (!isAdmin) {
    return (
      <DashboardShell
        title="Mon espace de travail"
        subtitle={`${user?.jobTitle ?? "Équipe"} — CMC Formation`}
      >
        <StaffDashboardOverview />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell
      title="Tableau de bord"
      subtitle="Centre de pilotage — décisions & performance"
    >
      <DashboardOverview />
    </DashboardShell>
  );
}

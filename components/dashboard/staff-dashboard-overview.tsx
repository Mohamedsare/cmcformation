"use client";

import Link from "next/link";
import {
  Award,
  BookOpen,
  ClipboardList,
  CreditCard,
  GraduationCap,
  MessageSquare,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DASHBOARD_NAV_ITEMS } from "@/lib/auth/permissions";
import { dashboardStats } from "@/data/admin/mock-data";
import { useAuth } from "./auth-provider";

const quickStats = [
  {
    permission: "inscriptions.view" as const,
    label: "Demandes en attente",
    value: String(dashboardStats.demandesEnAttente),
    href: "/dashboard/inscriptions",
    icon: UserCheck,
    color: "text-[#F97316]",
  },
  {
    permission: "messages.view" as const,
    label: "Messages non lus",
    value: String(dashboardStats.messagesNonLus),
    href: "/dashboard/messages",
    icon: MessageSquare,
    color: "text-[#1E3A5F]",
  },
  {
    permission: "apprenants.view" as const,
    label: "Apprenants actifs",
    value: String(dashboardStats.apprenantsActifs),
    href: "/dashboard/apprenants",
    icon: GraduationCap,
    color: "text-emerald-600",
  },
  {
    permission: "paiements.view" as const,
    label: "Paiements en retard",
    value: String(dashboardStats.paiementsRetard),
    href: "/dashboard/paiements",
    icon: CreditCard,
    color: "text-red-500",
  },
];

export function StaffDashboardOverview() {
  const { user, hasPermission } = useAuth();

  const accessibleModules = DASHBOARD_NAV_ITEMS.filter(
    (item) =>
      item.href !== "/dashboard" &&
      item.href !== "/dashboard/roles" &&
      hasPermission(item.permission)
  );

  const visibleStats = quickStats.filter((s) => hasPermission(s.permission));

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#1E3A5F]/15 bg-gradient-to-br from-[#1E3A5F] to-[#254a73] p-6 text-white shadow-lg sm:p-8">
        <p className="text-sm font-medium text-white/70">Espace de travail</p>
        <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
          Bonjour, {user?.name.split(" ")[0]}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">
          {user?.jobTitle} — CMC Formation Koudougou. Voici les modules et tâches
          que la direction vous a délégués.
        </p>
      </div>

      {visibleStats.length > 0 && (
        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-[#111827]">
            À traiter en priorité
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {visibleStats.map((stat) => (
              <Link
                key={stat.href}
                href={stat.href}
                className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <p className="mt-3 text-2xl font-bold text-[#111827]">{stat.value}</p>
                <p className="text-sm text-[#6B7280]">{stat.label}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-4 font-display text-lg font-bold text-[#111827]">
          Vos modules
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {accessibleModules.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-start gap-4 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all hover:border-[#F97316]/30 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E3A5F]/10 text-[#1E3A5F]">
                <item.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-semibold text-[#111827]">{item.label}</p>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Ouvrir le module →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/80 p-5">
        <div className="flex items-start gap-3">
          <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold text-amber-900">Rappel</p>
            <p className="mt-1 text-sm text-amber-800/90">
              Vous ne voyez que les actions autorisées par l&apos;administrateur.
              Pour un nouvel accès (paiements, certificats, etc.), contactez la
              direction.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {hasPermission("inscriptions.view") && (
          <Button variant="accent" asChild>
            <Link href="/dashboard/inscriptions">
              <UserCheck className="h-4 w-4" />
              Voir les inscriptions
            </Link>
          </Button>
        )}
        {hasPermission("messages.view") && (
          <Button variant="outline" asChild>
            <Link href="/dashboard/messages">
              <MessageSquare className="h-4 w-4" />
              Messages
            </Link>
          </Button>
        )}
        {hasPermission("certificats.view") && (
          <Button variant="outline" asChild>
            <Link href="/dashboard/certificats">
              <Award className="h-4 w-4" />
              Certificats
            </Link>
          </Button>
        )}
        {hasPermission("formations.view") && (
          <Button variant="outline" asChild>
            <Link href="/dashboard/formations">
              <BookOpen className="h-4 w-4" />
              Formations
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

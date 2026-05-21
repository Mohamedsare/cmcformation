"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, X, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { DASHBOARD_NAV_ITEMS } from "@/lib/auth/permissions";
import { cn } from "@/lib/utils";
import { useAuth } from "./auth-provider";

import {
  DASHBOARD_SIDEBAR_COLLAPSED,
  DASHBOARD_SIDEBAR_EXPANDED,
} from "./layout-constants";

export const SIDEBAR_WIDTH_EXPANDED = DASHBOARD_SIDEBAR_EXPANDED;
export const SIDEBAR_WIDTH_COLLAPSED = DASHBOARD_SIDEBAR_COLLAPSED;

interface DashboardSidebarProps {
  open: boolean;
  collapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

export function DashboardSidebar({
  open,
  collapsed,
  onClose,
  onToggleCollapse,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { user, hasPermission, logout } = useAuth();
  const narrow = collapsed;

  const navItems = DASHBOARD_NAV_ITEMS.filter((item) => {
    if (item.adminOnly && user?.role !== "admin") return false;
    return hasPermission(item.permission);
  });

  const brandSubtitle =
    user?.role === "admin" ? "Administration" : user?.jobTitle ?? "Équipe";

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-label="Fermer le menu"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/10 bg-[#0f1729] text-white transition-[width,transform] duration-300 ease-in-out",
          narrow ? "w-[60px]" : "w-[232px]",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div
          className={cn(
            "flex h-12 shrink-0 items-center border-b border-white/10",
            narrow ? "justify-center px-2" : "justify-between gap-2 px-4"
          )}
        >
          <Link
            href="/dashboard"
            className={cn(
              "flex items-center",
              narrow ? "justify-center" : "min-w-0 flex-1 gap-2"
            )}
            onClick={onClose}
            title="Tableau de bord"
          >
            <span className="relative block h-8 w-8 shrink-0 overflow-hidden rounded-lg">
              <Image src={siteConfig.logo} alt="" fill className="object-cover" sizes="32px" />
            </span>
            {!narrow && (
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-bold">CMC Gestion</p>
                <p className="truncate text-[9px] text-white/50">{brandSubtitle}</p>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg hover:bg-white/10 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          className={cn(
            "flex-1 overflow-y-auto overflow-x-hidden",
            narrow ? "space-y-0.5 p-1.5" : "space-y-0.5 p-2"
          )}
        >
          {navItems.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                title={narrow ? item.label : undefined}
                className={cn(
                  "relative flex min-h-9 items-center rounded-lg font-medium transition-colors",
                  narrow ? "justify-center px-0 py-2" : "gap-2.5 px-2.5 py-2 text-xs",
                  active
                    ? "bg-[#F97316] text-white shadow-lg shadow-[#F97316]/20"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <item.icon
                  className={cn("shrink-0", narrow ? "h-5 w-5" : "h-4 w-4")}
                />
                {!narrow && <span className="flex-1 truncate">{item.label}</span>}
                {item.badge && !narrow && hasPermission("messages.view") && (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
                {item.badge && narrow && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
                )}
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "shrink-0 border-t border-white/10",
            narrow ? "space-y-0.5 p-1.5" : "space-y-0.5 p-2"
          )}
        >
          <button
            type="button"
            onClick={onToggleCollapse}
            className={cn(
              "hidden w-full min-h-9 items-center rounded-lg text-xs text-white/60 transition-colors hover:bg-white/10 hover:text-white lg:flex",
              narrow ? "justify-center px-0" : "gap-3 px-3"
            )}
            aria-label={narrow ? "Agrandir le menu" : "Réduire le menu"}
            title={narrow ? "Agrandir le menu" : "Réduire le menu"}
          >
            {narrow ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">Réduire</span>
              </>
            )}
          </button>

          <Link
            href="/"
            title="Retour au site"
            className={cn(
              "flex min-h-9 items-center rounded-lg text-xs text-white/60 hover:bg-white/10 hover:text-white",
              narrow ? "justify-center px-0" : "gap-3 px-3"
            )}
          >
            <LogOut className={cn("shrink-0", narrow ? "h-5 w-5" : "h-4 w-4")} />
            {!narrow && <span>Retour au site</span>}
          </Link>

          <button
            type="button"
            onClick={() => {
              logout();
              window.location.href = "/dashboard/connexion";
            }}
            className={cn(
              "flex w-full min-h-9 items-center rounded-lg text-xs text-white/60 hover:bg-red-500/20 hover:text-red-200",
              narrow ? "justify-center px-0" : "gap-3 px-3"
            )}
            title="Se déconnecter"
          >
            <LogOut className={cn("shrink-0", narrow ? "h-5 w-5" : "h-4 w-4")} />
            {!narrow && <span>Se déconnecter</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

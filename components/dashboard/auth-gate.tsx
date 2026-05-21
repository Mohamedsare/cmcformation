"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DASHBOARD_NAV_ITEMS, ROUTE_PERMISSIONS } from "@/lib/auth/permissions";
import { useAuth } from "./auth-provider";

function getFirstAllowedRoute(
  hasPermission: (p: import("@/lib/auth/permissions").PermissionId) => boolean
): string {
  const item = DASHBOARD_NAV_ITEMS.find((nav) => hasPermission(nav.permission));
  return item?.href ?? "/dashboard/connexion";
}

const PUBLIC_PATHS = ["/dashboard/connexion"];

export function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, hasPermission } = useAuth();

  const isPublic = PUBLIC_PATHS.some((p) => pathname === p);

  useEffect(() => {
    if (!ready) return;

    if (!user && !isPublic) {
      router.replace("/dashboard/connexion");
      return;
    }

    if (user && pathname === "/dashboard/connexion") {
      router.replace("/dashboard");
      return;
    }

    if (user && !isPublic) {
      const required = ROUTE_PERMISSIONS[pathname];
      if (required && !hasPermission(required)) {
        router.replace(getFirstAllowedRoute(hasPermission));
        return;
      }
      if (
        pathname === "/dashboard" &&
        !hasPermission("dashboard.view")
      ) {
        router.replace(getFirstAllowedRoute(hasPermission));
      }
    }
  }, [ready, user, pathname, isPublic, router, hasPermission]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f1f5f9] text-sm text-[#6B7280]">
        Chargement du tableau de bord…
      </div>
    );
  }

  if (!user && !isPublic) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f1f5f9] text-sm text-[#6B7280]">
        Redirection…
      </div>
    );
  }

  return <>{children}</>;
}

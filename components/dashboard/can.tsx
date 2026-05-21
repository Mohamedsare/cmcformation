"use client";

import type { PermissionId } from "@/lib/auth/permissions";
import { useAuth } from "./auth-provider";

interface CanProps {
  permission: PermissionId | PermissionId[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function Can({ permission, children, fallback = null }: CanProps) {
  const { hasPermission, hasAnyPermission } = useAuth();
  const allowed = Array.isArray(permission)
    ? hasAnyPermission(permission)
    : hasPermission(permission);

  if (!allowed) return <>{fallback}</>;
  return <>{children}</>;
}

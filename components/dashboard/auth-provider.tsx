"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { PermissionId } from "@/lib/auth/permissions";
import {
  authenticate,
  clearSession,
  getSession,
  getUserPermissions,
  resolveUserFromSession,
  setSession,
} from "@/lib/auth/session";
import type { AuthUser } from "@/lib/auth/types";

interface AuthContextValue {
  user: AuthUser | null;
  permissions: PermissionId[];
  ready: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  hasPermission: (permission: PermissionId) => boolean;
  hasAnyPermission: (permissions: PermissionId[]) => boolean;
  refreshPermissions: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [permissions, setPermissions] = useState<PermissionId[]>([]);
  const [ready, setReady] = useState(false);

  const syncFromStorage = useCallback(() => {
    const session = getSession();
    const resolved = resolveUserFromSession(session);
    setUser(resolved);
    setPermissions(getUserPermissions(resolved));
    setReady(true);
  }, []);

  useEffect(() => {
    syncFromStorage();
  }, [syncFromStorage]);

  const login = useCallback(
    (email: string, password: string) => {
      const authUser = authenticate(email, password);
      if (!authUser) return false;
      setSession({
        userId: authUser.id,
        role: authUser.role,
        loggedAt: new Date().toISOString(),
      });
      setUser(authUser);
      setPermissions(getUserPermissions(authUser));
      return true;
    },
    []
  );

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setPermissions([]);
  }, []);

  const refreshPermissions = useCallback(() => {
    if (!user) return;
    setPermissions(getUserPermissions(user));
  }, [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      permissions,
      ready,
      isAdmin: user?.role === "admin",
      login,
      logout,
      hasPermission: (permission) =>
        user?.role === "admin" || permissions.includes(permission),
      hasAnyPermission: (perms) =>
        user?.role === "admin" || perms.some((p) => permissions.includes(p)),
      refreshPermissions,
    }),
    [user, permissions, ready, login, logout, refreshPermissions]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth doit être utilisé dans AuthProvider");
  }
  return ctx;
}

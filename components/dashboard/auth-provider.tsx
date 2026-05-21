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
  clearSession,
  getSession,
  getUserPermissions,
  resolveUserFromSession,
  setRememberedEmail,
  setSession,
  tryLogin,
  type LoginAttemptResult,
} from "@/lib/auth/session";
import type { AuthUser } from "@/lib/auth/types";

interface AuthContextValue {
  user: AuthUser | null;
  permissions: PermissionId[];
  ready: boolean;
  isAdmin: boolean;
  login: (
    email: string,
    password: string,
    remember?: boolean
  ) => LoginAttemptResult;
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
    (email: string, password: string, remember = true): LoginAttemptResult => {
      const result = tryLogin(email, password);
      if (!result.ok) return result;
      setRememberedEmail(email, remember);
      setSession({
        userId: result.user.id,
        role: result.user.role,
        loggedAt: new Date().toISOString(),
      });
      setUser(result.user);
      setPermissions(getUserPermissions(result.user));
      return result;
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

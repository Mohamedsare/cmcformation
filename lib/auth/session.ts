import { ADMIN_USER } from "./defaults";
import { ALL_PERMISSION_IDS, type PermissionId } from "./permissions";
import { getStaffByEmail, getStaffById } from "./roles-storage";
import type { AuthSession, AuthUser } from "./types";

const SESSION_KEY = "cmc-auth-session";

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
}

export function authenticate(
  email: string,
  password: string
): AuthUser | null {
  const normalized = email.trim().toLowerCase();

  if (
    normalized === ADMIN_USER.email.toLowerCase() &&
    password === ADMIN_USER.password
  ) {
    return {
      id: ADMIN_USER.id,
      email: ADMIN_USER.email,
      name: ADMIN_USER.name,
      role: "admin",
      jobTitle: ADMIN_USER.jobTitle,
      initials: ADMIN_USER.initials,
    };
  }

  const staff = getStaffByEmail(normalized);
  if (staff && staff.password === password) {
    return {
      id: staff.id,
      email: staff.email,
      name: staff.name,
      role: "staff",
      staffPreset: staff.preset,
      jobTitle: staff.jobTitle,
      initials: staff.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };
  }

  return null;
}

export function resolveUserFromSession(session: AuthSession | null): AuthUser | null {
  if (!session) return null;

  if (session.role === "admin") {
    return {
      id: ADMIN_USER.id,
      email: ADMIN_USER.email,
      name: ADMIN_USER.name,
      role: "admin",
      jobTitle: ADMIN_USER.jobTitle,
      initials: ADMIN_USER.initials,
    };
  }

  const staff = getStaffById(session.userId);
  if (!staff || !staff.active) return null;

  return {
    id: staff.id,
    email: staff.email,
    name: staff.name,
    role: "staff",
    staffPreset: staff.preset,
    jobTitle: staff.jobTitle,
    initials: staff.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
  };
}

export function getUserPermissions(user: AuthUser | null): PermissionId[] {
  if (!user) return [];
  if (user.role === "admin") {
    return [...ALL_PERMISSION_IDS];
  }
  const staff = getStaffById(user.id);
  return staff?.permissions ?? [];
}

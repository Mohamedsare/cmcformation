import { ADMIN_USER } from "./defaults";
import { ALL_PERMISSION_IDS, type PermissionId } from "./permissions";
import { getStaffById, getStaffMembers } from "./roles-storage";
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

export type LoginErrorCode = "invalid_credentials" | "account_disabled" | "empty_fields";

export type LoginAttemptResult =
  | { ok: true; user: AuthUser }
  | { ok: false; error: LoginErrorCode };

const REMEMBER_EMAIL_KEY = "cmc-auth-remember-email";

export function getRememberedEmail(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(REMEMBER_EMAIL_KEY) ?? "";
}

export function setRememberedEmail(email: string, remember: boolean): void {
  if (typeof window === "undefined") return;
  if (remember && email.trim()) {
    localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim().toLowerCase());
  } else {
    localStorage.removeItem(REMEMBER_EMAIL_KEY);
  }
}

function staffToAuthUser(staff: {
  id: string;
  email: string;
  name: string;
  preset: import("./permissions").StaffRolePreset;
  jobTitle: string;
}): AuthUser {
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

export function tryLogin(email: string, password: string): LoginAttemptResult {
  const normalized = email.trim().toLowerCase();
  const pwd = password;

  if (!normalized || !pwd) {
    return { ok: false, error: "empty_fields" };
  }

  if (
    normalized === ADMIN_USER.email.toLowerCase() &&
    pwd === ADMIN_USER.password
  ) {
    return {
      ok: true,
      user: {
        id: ADMIN_USER.id,
        email: ADMIN_USER.email,
        name: ADMIN_USER.name,
        role: "admin",
        jobTitle: ADMIN_USER.jobTitle,
        initials: ADMIN_USER.initials,
      },
    };
  }

  const member = getStaffMembers().find(
    (m) => m.email.toLowerCase() === normalized
  );

  if (member) {
    if (!member.active) {
      return { ok: false, error: "account_disabled" };
    }
    if (member.password === pwd) {
      return { ok: true, user: staffToAuthUser(member) };
    }
  }

  return { ok: false, error: "invalid_credentials" };
}

export function authenticate(
  email: string,
  password: string
): AuthUser | null {
  const result = tryLogin(email, password);
  return result.ok ? result.user : null;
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

import { DEFAULT_STAFF_MEMBERS } from "./defaults";
import type { PermissionId, StaffRolePreset } from "./permissions";
import { ALL_PERMISSION_IDS, PRESET_PERMISSIONS } from "./permissions";
import type { StaffMemberConfig } from "./types";

const STAFF_STORAGE_KEY = "cmc-staff-members";

export interface StaffMemberRecord extends StaffMemberConfig {
  password: string;
}

function loadRaw(): StaffMemberRecord[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STAFF_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StaffMemberRecord[];
  } catch {
    return null;
  }
}

export function getStaffMembers(): StaffMemberRecord[] {
  const stored = loadRaw();
  if (stored?.length) return stored;
  return DEFAULT_STAFF_MEMBERS.map((m) => ({ ...m }));
}

export function saveStaffMembers(members: StaffMemberRecord[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STAFF_STORAGE_KEY, JSON.stringify(members));
}

export function updateStaffMember(
  id: string,
  patch: Partial<
    Pick<
      StaffMemberRecord,
      "name" | "jobTitle" | "preset" | "permissions" | "active" | "email" | "password"
    >
  >
): StaffMemberRecord[] {
  const next = getStaffMembers().map((m) =>
    m.id === id ? { ...m, ...patch } : m
  );
  saveStaffMembers(next);
  return next;
}

export function isEmailTaken(email: string, excludeId?: string): boolean {
  const normalized = email.trim().toLowerCase();
  return getStaffMembers().some(
    (m) => m.email.toLowerCase() === normalized && m.id !== excludeId
  );
}

export function createStaffMember(
  data: Omit<StaffMemberRecord, "id"> & { id?: string }
): { members: StaffMemberRecord[]; error?: string } {
  const email = data.email.trim().toLowerCase();
  if (!email) return { members: getStaffMembers(), error: "Courriel requis" };
  if (isEmailTaken(email)) {
    return { members: getStaffMembers(), error: "Ce courriel est déjà utilisé" };
  }
  if (!data.password?.trim()) {
    return { members: getStaffMembers(), error: "Mot de passe requis" };
  }
  const member: StaffMemberRecord = {
    ...data,
    id: data.id ?? `staff-${Date.now().toString(36)}`,
    email,
    active: data.active ?? true,
  };
  const next = [...getStaffMembers(), member];
  saveStaffMembers(next);
  return { members: next };
}

export function deleteStaffMember(id: string): StaffMemberRecord[] {
  const next = getStaffMembers().filter((m) => m.id !== id);
  saveStaffMembers(next);
  return next;
}

export function setStaffActive(id: string, active: boolean): StaffMemberRecord[] {
  return updateStaffMember(id, { active });
}

export function getStaffById(id: string): StaffMemberRecord | undefined {
  return getStaffMembers().find((m) => m.id === id);
}

export function getStaffByEmail(email: string): StaffMemberRecord | undefined {
  const normalized = email.trim().toLowerCase();
  return getStaffMembers().find(
    (m) => m.email.toLowerCase() === normalized && m.active
  );
}

export function resolvePermissions(
  preset: StaffRolePreset,
  custom: PermissionId[]
): PermissionId[] {
  if (preset === "custom") {
    return custom.filter((p) => ALL_PERMISSION_IDS.includes(p));
  }
  return [...PRESET_PERMISSIONS[preset]];
}

export function resetStaffMembersToDefaults(): StaffMemberRecord[] {
  const defaults = DEFAULT_STAFF_MEMBERS.map((m) => ({ ...m }));
  saveStaffMembers(defaults);
  return defaults;
}

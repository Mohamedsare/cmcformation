import type { PermissionId, StaffRolePreset } from "./permissions";

export type UserRole = "admin" | "staff";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  staffPreset?: StaffRolePreset;
  jobTitle: string;
  initials: string;
}

export interface StaffMemberConfig {
  id: string;
  email: string;
  name: string;
  jobTitle: string;
  preset: StaffRolePreset;
  permissions: PermissionId[];
  active: boolean;
}

export interface AuthSession {
  userId: string;
  role: UserRole;
  loggedAt: string;
}

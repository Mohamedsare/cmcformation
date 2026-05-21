import { PRESET_PERMISSIONS } from "./permissions";
import type { StaffMemberRecord } from "./roles-storage";

export const ADMIN_USER = {
  id: "admin-1",
  email: "admin@cmcformation.bf",
  password: "admin2026",
  name: "Direction CMC",
  jobTitle: "Administrateur principal",
  initials: "DC",
};

export const DEFAULT_STAFF_MEMBERS: StaffMemberRecord[] = [
  {
    id: "staff-1",
    email: "secretariat@cmcformation.bf",
    password: "secret2026",
    name: "Aminata Traoré",
    jobTitle: "Secrétaire",
    preset: "secretaire",
    permissions: [...PRESET_PERMISSIONS.secretaire],
    active: true,
  },
  {
    id: "staff-2",
    email: "gerante@cmcformation.bf",
    password: "gerante2026",
    name: "Mariam Compaoré",
    jobTitle: "Gérante du centre",
    preset: "gerante",
    permissions: [...PRESET_PERMISSIONS.gerante],
    active: true,
  },
];

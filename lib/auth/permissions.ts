import type { LucideIcon } from "lucide-react";
import {
  Award,
  BookOpen,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Globe,
  Shield,
  UserCheck,
} from "lucide-react";

export type PermissionId =
  | "dashboard.view"
  | "inscriptions.view"
  | "inscriptions.create"
  | "inscriptions.edit"
  | "inscriptions.export"
  | "apprenants.view"
  | "apprenants.create"
  | "apprenants.export"
  | "certificats.view"
  | "certificats.issue"
  | "certificats.revoke"
  | "certificats.export"
  | "formations.view"
  | "formations.edit"
  | "paiements.view"
  | "paiements.record"
  | "paiements.export"
  | "messages.view"
  | "messages.reply"
  | "messages.archive"
  | "parametres.view"
  | "roles.manage"
  | "site-public.view"
  | "site-public.manage";

export type StaffRolePreset = "secretaire" | "gerante" | "custom";

export interface PermissionMeta {
  id: PermissionId;
  label: string;
  description: string;
}

export interface PermissionGroup {
  id: string;
  label: string;
  description: string;
  permissions: PermissionMeta[];
}

export const ALL_PERMISSION_IDS: PermissionId[] = [
  "dashboard.view",
  "inscriptions.view",
  "inscriptions.create",
  "inscriptions.edit",
  "inscriptions.export",
  "apprenants.view",
  "apprenants.create",
  "apprenants.export",
  "certificats.view",
  "certificats.issue",
  "certificats.revoke",
  "certificats.export",
  "formations.view",
  "formations.edit",
  "paiements.view",
  "paiements.record",
  "paiements.export",
  "messages.view",
  "messages.reply",
  "messages.archive",
  "parametres.view",
  "roles.manage",
  "site-public.view",
  "site-public.manage",
];

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    id: "overview",
    label: "Tableau de bord",
    description: "Vue d'ensemble et indicateurs",
    permissions: [
      {
        id: "dashboard.view",
        label: "Consulter le tableau de bord",
        description: "Accès à l'accueil du tableau de bord",
      },
    ],
  },
  {
    id: "inscriptions",
    label: "Inscriptions",
    description: "Demandes et dossiers candidats",
    permissions: [
      {
        id: "inscriptions.view",
        label: "Voir les inscriptions",
        description: "Liste et détail des demandes",
      },
      {
        id: "inscriptions.create",
        label: "Créer une inscription",
        description: "Inscription manuelle au secrétariat",
      },
      {
        id: "inscriptions.edit",
        label: "Modifier le statut",
        description: "Valider, refuser, mettre en cours",
      },
      {
        id: "inscriptions.export",
        label: "Exporter les inscriptions",
        description: "Téléchargement CSV",
      },
    ],
  },
  {
    id: "apprenants",
    label: "Apprenants",
    description: "Suivi des parcours",
    permissions: [
      {
        id: "apprenants.view",
        label: "Voir les apprenants",
        description: "Fiches et progression",
      },
      {
        id: "apprenants.create",
        label: "Inscrire un apprenant",
        description: "Création fiche + inscription",
      },
      {
        id: "apprenants.export",
        label: "Exporter la liste",
        description: "Téléchargement CSV",
      },
    ],
  },
  {
    id: "certificats",
    label: "Certificats",
    description: "Délivrance et vérification",
    permissions: [
      {
        id: "certificats.view",
        label: "Voir les certificats",
        description: "Liste et aperçu",
      },
      {
        id: "certificats.issue",
        label: "Émettre un certificat",
        description: "Délivrance officielle",
      },
      {
        id: "certificats.revoke",
        label: "Révoquer un certificat",
        description: "Annulation d'un certificat délivré",
      },
      {
        id: "certificats.export",
        label: "Exporter les certificats",
        description: "Téléchargement CSV",
      },
    ],
  },
  {
    id: "formations",
    label: "Formations",
    description: "Catalogue des filières",
    permissions: [
      {
        id: "formations.view",
        label: "Voir le catalogue",
        description: "Consultation des formations",
      },
      {
        id: "formations.edit",
        label: "Modifier le catalogue",
        description: "Création et édition des filières",
      },
    ],
  },
  {
    id: "paiements",
    label: "Paiements",
    description: "Encaissements et factures",
    permissions: [
      {
        id: "paiements.view",
        label: "Voir les paiements",
        description: "Historique et impayés",
      },
      {
        id: "paiements.record",
        label: "Enregistrer un paiement",
        description: "Encaissement et facture",
      },
      {
        id: "paiements.export",
        label: "Exporter les paiements",
        description: "Rapport CSV",
      },
    ],
  },
  {
    id: "messages",
    label: "Messages",
    description: "Contact et prospects",
    permissions: [
      {
        id: "messages.view",
        label: "Voir les messages",
        description: "Boîte de réception",
      },
      {
        id: "messages.reply",
        label: "Répondre aux messages",
        description: "Réponse par courriel",
      },
      {
        id: "messages.archive",
        label: "Archiver les messages",
        description: "Classement et archivage",
      },
    ],
  },
  {
    id: "admin",
    label: "Administration",
    description: "Réservé à la direction",
    permissions: [
      {
        id: "parametres.view",
        label: "Paramètres du centre",
        description: "Configuration générale",
      },
      {
        id: "roles.manage",
        label: "Rôles et permissions",
        description: "Délégation des accès équipe",
      },
      {
        id: "site-public.view",
        label: "Voir le site public (stats)",
        description: "Analytiques et visiteurs en ligne",
      },
      {
        id: "site-public.manage",
        label: "Gérer le site public",
        description: "Bandeau, maintenance, pages visibles",
      },
    ],
  },
];

export const ROUTE_PERMISSIONS: Record<string, PermissionId> = {
  "/dashboard": "dashboard.view",
  "/dashboard/inscriptions": "inscriptions.view",
  "/dashboard/apprenants": "apprenants.view",
  "/dashboard/certificats": "certificats.view",
  "/dashboard/formations": "formations.view",
  "/dashboard/paiements": "paiements.view",
  "/dashboard/messages": "messages.view",
  "/dashboard/parametres": "parametres.view",
  "/dashboard/roles": "roles.manage",
  "/dashboard/site-public": "site-public.view",
};

export interface NavItemConfig {
  href: string;
  label: string;
  icon: LucideIcon;
  permission: PermissionId;
  exact?: boolean;
  badge?: number;
  adminOnly?: boolean;
}

export const DASHBOARD_NAV_ITEMS: NavItemConfig[] = [
  {
    href: "/dashboard",
    label: "Tableau de bord",
    icon: LayoutDashboard,
    permission: "dashboard.view",
    exact: true,
  },
  {
    href: "/dashboard/inscriptions",
    label: "Inscriptions",
    icon: UserCheck,
    permission: "inscriptions.view",
  },
  {
    href: "/dashboard/apprenants",
    label: "Apprenants",
    icon: GraduationCap,
    permission: "apprenants.view",
  },
  {
    href: "/dashboard/certificats",
    label: "Certificats",
    icon: Award,
    permission: "certificats.view",
  },
  {
    href: "/dashboard/formations",
    label: "Formations",
    icon: BookOpen,
    permission: "formations.view",
  },
  {
    href: "/dashboard/paiements",
    label: "Paiements",
    icon: CreditCard,
    permission: "paiements.view",
  },
  {
    href: "/dashboard/messages",
    label: "Messages",
    icon: MessageSquare,
    permission: "messages.view",
    badge: 6,
  },
  {
    href: "/dashboard/site-public",
    label: "Site public",
    icon: Globe,
    permission: "site-public.view",
    adminOnly: true,
  },
  {
    href: "/dashboard/roles",
    label: "Rôles & permissions",
    icon: Shield,
    permission: "roles.manage",
    adminOnly: true,
  },
  {
    href: "/dashboard/parametres",
    label: "Paramètres",
    icon: Settings,
    permission: "parametres.view",
  },
];

export const PRESET_PERMISSIONS: Record<StaffRolePreset, PermissionId[]> = {
  secretaire: [
    "dashboard.view",
    "inscriptions.view",
    "inscriptions.create",
    "inscriptions.edit",
    "inscriptions.export",
    "apprenants.view",
    "apprenants.create",
    "messages.view",
    "messages.reply",
    "messages.archive",
    "formations.view",
  ],
  gerante: [
    "dashboard.view",
    "inscriptions.view",
    "inscriptions.create",
    "inscriptions.edit",
    "inscriptions.export",
    "apprenants.view",
    "apprenants.create",
    "apprenants.export",
    "certificats.view",
    "certificats.issue",
    "certificats.export",
    "formations.view",
    "paiements.view",
    "paiements.record",
    "paiements.export",
    "messages.view",
    "messages.reply",
    "messages.archive",
  ],
  custom: [],
};

export function getPermissionLabel(id: PermissionId): string {
  for (const group of PERMISSION_GROUPS) {
    const found = group.permissions.find((p) => p.id === id);
    if (found) return found.label;
  }
  return id;
}

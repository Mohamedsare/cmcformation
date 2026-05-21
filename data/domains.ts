import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  Factory,
  HardHat,
  Mountain,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";

export type DomainId =
  | "mines"
  | "conduite"
  | "electricite"
  | "industrie"
  | "commerce"
  | "hse";

export interface TrainingDomain {
  id: DomainId;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  filterLabel: string;
}

export const trainingDomains: TrainingDomain[] = [
  {
    id: "mines",
    title: "Mines & exploitation minière",
    description:
      "Formations orientées exploitation minière, traitement de minerai, carrière, mine souterraine et techniques minières.",
    icon: Mountain,
    image: "/images/domaine-formation/mine-exploitation-miniere.png",
    filterLabel: "Mines",
  },
  {
    id: "conduite",
    title: "Conduite d'engins lourds",
    description:
      "Formation à la conduite d'engins comme dumper, chargeuse, excavateur, manitou, bulldozer, niveleuse, grue et tractopelle.",
    icon: Truck,
    image: "/images/domaine-formation/conduite-engins-lourds.png",
    filterLabel: "Conduite d'engins",
  },
  {
    id: "electricite",
    title: "Électricité & énergie",
    description:
      "Électricité bâtiment, électricité automobile, électricité d'usine et installation solaire.",
    icon: Zap,
    image: "/images/domaine-formation/electricite-energie.png",
    filterLabel: "Électricité",
  },
  {
    id: "industrie",
    title: "Industrie & maintenance",
    description:
      "Maintenance d'engins lourds, maintenance usine, mécanique générale et instrumentation.",
    icon: Factory,
    image: "/images/domaine-formation/maintenance-industriel.png",
    filterLabel: "Industrie",
  },
  {
    id: "commerce",
    title: "Commerce, gestion & services",
    description:
      "Secrétariat, comptabilité, caisse, gestion de stock, transport, logistique, tourisme, hôtellerie et commerce.",
    icon: BriefcaseBusiness,
    image: "/images/domaine-formation/gestion-services.png",
    filterLabel: "Commerce",
  },
  {
    id: "hse",
    title: "Santé, sécurité & environnement",
    description:
      "Hygiène, santé, sécurité au travail, environnement et renforcement des capacités.",
    icon: ShieldCheck,
    image: "/images/domaine-formation/sante-securite-envirronnement.png",
    filterLabel: "HSE",
  },
];

export const domainFilters = [
  "Tous",
  "Mines",
  "Conduite d'engins",
  "Électricité",
  "Industrie",
  "Commerce",
  "HSE",
  "Informatique",
  "Logistique",
] as const;

export type DomainFilter = (typeof domainFilters)[number];

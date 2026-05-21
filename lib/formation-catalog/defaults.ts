import { formations as seedFormations } from "@/data/formations";
import { trainingDomains } from "@/data/domains";
import type {
  FormationCatalogState,
  FormationCategoryMeta,
  FormationDomainMeta,
} from "./types";

export const DEFAULT_CATEGORIES: FormationCategoryMeta[] = [
  {
    id: "technique",
    label: "Technique",
    description: "Filières techniques, industrielles et minières",
  },
  {
    id: "conduite",
    label: "Conduite",
    description: "Conduite d'engins et engins lourds",
  },
  {
    id: "commerce",
    label: "Commerce",
    description: "Commerce, gestion, services et logistique",
  },
];

export const DEFAULT_DOMAINS: FormationDomainMeta[] = trainingDomains.map((d) => ({
  id: d.id,
  title: d.title,
  filterLabel: d.filterLabel,
  description: d.description,
  image: d.image,
}));

export function getDefaultCatalogState(): FormationCatalogState {
  return {
    formations: [...seedFormations],
    categories: [...DEFAULT_CATEGORIES],
    domains: [...DEFAULT_DOMAINS],
  };
}

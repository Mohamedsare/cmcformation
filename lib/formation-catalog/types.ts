import type { Formation } from "@/data/formations";

export interface FormationCategoryMeta {
  id: string;
  label: string;
  description?: string;
}

export interface FormationDomainMeta {
  id: string;
  title: string;
  filterLabel: string;
  description: string;
  image?: string;
}

export interface FormationCatalogState {
  formations: Formation[];
  categories: FormationCategoryMeta[];
  domains: FormationDomainMeta[];
}

export type FormationFormValues = {
  slug: string;
  name: string;
  domainId: string;
  categoryId: string;
  duration: string;
  cost: number;
  inscription: number;
  tranches: number[];
  description: string;
  image: string;
  popular: boolean;
  level: string;
  certificate: string;
  learnings: string[];
  careers: string[];
  conditions: string[];
};

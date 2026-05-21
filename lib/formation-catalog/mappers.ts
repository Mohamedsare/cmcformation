import type { Formation, FormationCategory } from "@/data/formations";
import type {
  FormationCatalogState,
  FormationDomainMeta,
  FormationFormValues,
} from "./types";
import { slugify } from "./storage";

const DEFAULT_CONDITIONS = [
  "Frais d'inscription : 25 000 FCFA",
  "Pièce d'identité valide",
  "Contact WhatsApp pour finaliser l'inscription",
];

export function domainById(
  domains: FormationDomainMeta[],
  id: string
): FormationDomainMeta | undefined {
  return domains.find((d) => d.id === id);
}

export function formationToFormValues(
  formation: Formation,
  domains: FormationDomainMeta[]
): FormationFormValues {
  const domain = domains.find(
    (d) => d.filterLabel === formation.domainFilter || d.title === formation.domain
  );
  return {
    slug: formation.slug,
    name: formation.name,
    domainId: domain?.id ?? domains[0]?.id ?? "",
    categoryId: formation.category,
    duration: formation.duration,
    cost: formation.cost,
    inscription: formation.inscription,
    tranches: [...formation.tranches],
    description: formation.description,
    image: formation.image ?? "",
    popular: Boolean(formation.popular),
    level: formation.level ?? "",
    certificate: formation.certificate ?? "",
    learnings: formation.learnings.length ? [...formation.learnings] : [""],
    careers: formation.careers.length ? [...formation.careers] : [""],
    conditions: formation.conditions.length
      ? [...formation.conditions]
      : [...DEFAULT_CONDITIONS],
  };
}

export function emptyFormValues(
  domains: FormationDomainMeta[],
  categories: { id: string }[]
): FormationFormValues {
  return {
    slug: "",
    name: "",
    domainId: domains[0]?.id ?? "",
    categoryId: categories[0]?.id ?? "technique",
    duration: "06 à 12 mois",
    cost: 450000,
    inscription: 25000,
    tranches: [125000, 100000, 100000, 100000],
    description: "",
    image: "",
    popular: false,
    level: "",
    certificate: "Certificat professionnel",
    learnings: [""],
    careers: [""],
    conditions: [...DEFAULT_CONDITIONS],
  };
}

export function formValuesToFormation(
  values: FormationFormValues,
  domains: FormationDomainMeta[],
  existing?: Formation
): Formation {
  const domain = domainById(domains, values.domainId);
  const cleanList = (items: string[]) =>
    items.map((s) => s.trim()).filter(Boolean);

  const slug =
    values.slug.trim() ||
    slugify(values.name) ||
    `formation-${Date.now()}`;

  return {
    slug,
    name: values.name.trim(),
    domain: domain?.title ?? values.domainId,
    domainFilter: domain?.filterLabel ?? "Autre",
    category: values.categoryId as FormationCategory,
    duration: values.duration.trim(),
    cost: values.cost,
    inscription: values.inscription,
    tranches: values.tranches.filter((n) => n > 0),
    description: values.description.trim(),
    image: values.image.trim() || undefined,
    popular: values.popular,
    level: values.level.trim() || undefined,
    certificate: values.certificate.trim() || undefined,
    learnings: cleanList(values.learnings),
    careers: cleanList(values.careers),
    conditions: cleanList(values.conditions),
    ...(existing ? {} : {}),
  };
}

export function countFormationsUsingCategory(
  state: FormationCatalogState,
  categoryId: string
): number {
  return state.formations.filter((f) => f.category === categoryId).length;
}

export function countFormationsUsingDomain(
  state: FormationCatalogState,
  domainId: string
): number {
  const domain = domainById(state.domains, domainId);
  if (!domain) return 0;
  return state.formations.filter(
    (f) => f.domainFilter === domain.filterLabel || f.domain === domain.title
  ).length;
}

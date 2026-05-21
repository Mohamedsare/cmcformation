import { getDefaultCatalogState } from "./defaults";
import type { FormationCatalogState } from "./types";

const STORAGE_KEY = "cmcf_formation_catalog_v1";

export function loadFormationCatalog(): FormationCatalogState {
  if (typeof window === "undefined") return getDefaultCatalogState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultCatalogState();
    const parsed = JSON.parse(raw) as FormationCatalogState;
    if (!parsed.formations?.length) return getDefaultCatalogState();
    return {
      formations: parsed.formations,
      categories: parsed.categories?.length
        ? parsed.categories
        : getDefaultCatalogState().categories,
      domains: parsed.domains?.length
        ? parsed.domains
        : getDefaultCatalogState().domains,
    };
  } catch {
    return getDefaultCatalogState();
  }
}

export function saveFormationCatalog(state: FormationCatalogState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

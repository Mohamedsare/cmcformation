"use client";

import { useCallback, useEffect, useState } from "react";
import type { Formation } from "@/data/formations";
import { getDefaultCatalogState } from "@/lib/formation-catalog/defaults";
import { loadFormationCatalog, saveFormationCatalog } from "@/lib/formation-catalog/storage";
import type {
  FormationCatalogState,
  FormationCategoryMeta,
  FormationDomainMeta,
} from "@/lib/formation-catalog/types";

export function useFormationCatalog() {
  const [state, setState] = useState<FormationCatalogState | null>(null);

  useEffect(() => {
    setState(loadFormationCatalog());
  }, []);

  const persist = useCallback((next: FormationCatalogState) => {
    setState(next);
    saveFormationCatalog(next);
  }, []);

  const updateFormations = useCallback(
    (updater: (list: Formation[]) => Formation[]) => {
      setState((prev) => {
        if (!prev) return prev;
        const next = { ...prev, formations: updater(prev.formations) };
        saveFormationCatalog(next);
        return next;
      });
    },
    []
  );

  const upsertFormation = useCallback(
    (formation: Formation, previousSlug?: string) => {
      setState((prev) => {
        if (!prev) return prev;
        if (
          prev.formations.some(
            (f) => f.slug === formation.slug && f.slug !== previousSlug
          )
        ) {
          return prev;
        }
        const formations = previousSlug
          ? prev.formations.map((f) =>
              f.slug === previousSlug ? formation : f
            )
          : [formation, ...prev.formations];
        const next = { ...prev, formations };
        saveFormationCatalog(next);
        return next;
      });
    },
    []
  );

  const deleteFormation = useCallback((slug: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const next = {
        ...prev,
        formations: prev.formations.filter((f) => f.slug !== slug),
      };
      saveFormationCatalog(next);
      return next;
    });
  }, []);

  const upsertCategory = useCallback((category: FormationCategoryMeta) => {
    setState((prev) => {
      if (!prev) return prev;
      const exists = prev.categories.some((c) => c.id === category.id);
      const categories = exists
        ? prev.categories.map((c) => (c.id === category.id ? category : c))
        : [...prev.categories, category];
      const next = { ...prev, categories };
      saveFormationCatalog(next);
      return next;
    });
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const next = {
        ...prev,
        categories: prev.categories.filter((c) => c.id !== id),
      };
      saveFormationCatalog(next);
      return next;
    });
  }, []);

  const upsertDomain = useCallback((domain: FormationDomainMeta) => {
    setState((prev) => {
      if (!prev) {
        return prev;
      }
      const exists = prev.domains.some((d) => d.id === domain.id);
      const domains = exists
        ? prev.domains.map((d) => (d.id === domain.id ? domain : d))
        : [...prev.domains, domain];
      const next = { ...prev, domains };
      saveFormationCatalog(next);
      return next;
    });
  }, []);

  const deleteDomain = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const next = {
        ...prev,
        domains: prev.domains.filter((d) => d.id !== id),
      };
      saveFormationCatalog(next);
      return next;
    });
  }, []);

  return {
    ready: state !== null,
    formations: state?.formations ?? [],
    categories: state?.categories ?? [],
    domains: state?.domains ?? [],
    upsertFormation,
    deleteFormation,
    upsertCategory,
    deleteCategory,
    upsertDomain,
    deleteDomain,
    persist,
    reload: () => setState(loadFormationCatalog()),
    resetToDefaults: () => persist(getDefaultCatalogState()),
  };
}

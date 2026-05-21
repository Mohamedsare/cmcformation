"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { FormationCard } from "@/components/shared/formation-card";
import { PageHero } from "@/components/shared/page-hero";
import { Pagination } from "@/components/shared/pagination";
import { Input } from "@/components/ui/input";
import { domainFilters } from "@/data/domains";
import { formations } from "@/data/formations";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

export default function FormationsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("Tous");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    return formations.filter((f) => {
      const matchSearch =
        !search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.domain.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === "Tous" || f.domainFilter === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filtered.length);

  return (
    <>
      <PageHero
        title="Nos formations professionnelles"
        subtitle="Découvrez les filières disponibles à CMC Formation Koudougou."
      />

      <div className="sticky top-[4.5rem] z-30 border-b border-gray-200/80 bg-white/95 backdrop-blur-lg sm:top-20">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-3 sm:space-y-4 sm:px-6 sm:py-4 lg:px-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B7280]" />
            <Input
              placeholder="Rechercher une formation..."
              className="h-12 rounded-2xl border-gray-200 pl-12 text-base shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {domainFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98]",
                  filter === f
                    ? "bg-[#1E3A5F] text-white shadow-md"
                    : "bg-[#F9FAFB] text-[#6B7280] ring-1 ring-gray-200"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-sm font-medium text-[#6B7280]">
              <span className="font-display text-2xl font-bold text-[#1E3A5F] sm:text-3xl">
                {filtered.length}
              </span>{" "}
              formation{filtered.length > 1 ? "s" : ""}
            </p>
            {filtered.length > 0 && (
              <p className="text-sm text-[#6B7280]">
                Affichage {rangeStart}–{rangeEnd} · {PAGE_SIZE} par page
              </p>
            )}
          </div>

          {filtered.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
                {paginated.map((formation, i) => (
                  <SectionReveal key={formation.slug} delay={(i % 3) * 0.05}>
                    <FormationCard formation={formation} />
                  </SectionReveal>
                ))}
              </div>

              <Pagination
                className="mt-10 sm:mt-12"
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center sm:rounded-3xl sm:py-20">
              <p className="px-4 text-base font-medium text-[#6B7280]">
                Aucune formation ne correspond à votre recherche.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

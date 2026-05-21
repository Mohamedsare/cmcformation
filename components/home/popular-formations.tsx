import Link from "next/link";
import { SectionReveal } from "@/components/motion/section-reveal";
import { FormationCard } from "@/components/shared/formation-card";
import { Button } from "@/components/ui/button";
import { popularFormations } from "@/data/formations";

export function PopularFormations() {
  const items = popularFormations.length > 0 ? popularFormations : [];

  return (
    <section className="bg-[#F9FAFB] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#111827] sm:text-4xl">
                Formations populaires
              </h2>
              <p className="mt-2 text-[#6B7280]">
                Les filières les plus demandées à CMC Formation Koudougou.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/formations">Toutes les formations</Link>
            </Button>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((formation, i) => (
            <SectionReveal key={formation.slug} delay={i * 0.05}>
              <FormationCard formation={formation} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

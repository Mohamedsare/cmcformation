import Image from "next/image";
import Link from "next/link";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Button } from "@/components/ui/button";
import { trainingDomains } from "@/data/domains";

export function DomainsSection() {
  return (
    <section className="py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-[#111827] sm:text-4xl">
              Domaines de formation
            </h2>
            <p className="mt-4 text-[#6B7280]">
              Des filières adaptées aux réalités du marché burkinabè.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {trainingDomains.map((domain, i) => (
            <SectionReveal key={domain.id} delay={i * 0.05}>
              <article className="card-shine group h-full overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={domain.image}
                    alt={domain.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/30 to-transparent" />
                  <domain.icon className="absolute right-4 top-4 h-8 w-8 text-[#F97316]" />
                  <h3 className="absolute bottom-0 left-0 right-0 p-5 font-display text-lg font-bold text-white">
                    {domain.title}
                  </h3>
                </div>
                <p className="p-5 text-sm leading-relaxed text-[#6B7280]">
                  {domain.description}
                </p>
              </article>
            </SectionReveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <Link href="/formations">Explorer toutes les formations</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

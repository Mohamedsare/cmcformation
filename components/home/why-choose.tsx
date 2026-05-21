import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { siteConfig } from "@/data/site";

const points = [
  "Centre agréé par les autorités",
  "Formations orientées métiers pratiques",
  "Paiement par tranches accessible",
  "Filières adaptées au marché burkinabè",
  "Accompagnement vers l'insertion professionnelle",
  "Équipe pédagogique expérimentée",
];

export function WhyChoose() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <SectionReveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={siteConfig.whyImage}
              alt="Pourquoi choisir CMC Formation"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-3xl font-bold text-[#111827] sm:text-4xl">
            Pourquoi choisir CMC Formation ?
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            Un centre sérieux, agréé et orienté vers l&apos;insertion
            professionnelle des jeunes et des professionnels en reconversion.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <span className="text-[#111827]">{point}</span>
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>
    </section>
  );
}

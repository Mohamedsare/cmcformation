import Image from "next/image";
import type { Metadata } from "next";
import { Target, Eye, Heart } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionReveal } from "@/components/motion/section-reveal";
import { AgrementBadge } from "@/components/shared/agrement-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig, timeline } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos | CMC Formation Koudougou",
  description:
    "Découvrez CMC Formation Koudougou, centre agréé de formations professionnelles à Koudougou.",
};

const values = [
  {
    icon: Target,
    title: "Mission",
    text: "Former des profils compétents, pratiques et prêts à exercer des métiers utiles au développement économique.",
  },
  {
    icon: Eye,
    title: "Vision",
    text: "Devenir une référence régionale dans la formation professionnelle orientée métiers techniques et commerciaux.",
  },
  {
    icon: Heart,
    title: "Valeurs",
    text: "Discipline, compétence, sérieux, pratique, insertion, professionnalisme.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="À propos de CMC Formation"
        subtitle={`${siteConfig.fullName} — Agrément ${siteConfig.agrement}`}
      />
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionReveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src={siteConfig.buildingImage}
                  alt="Bâtiment CMC Formation Koudougou"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <AgrementBadge className="mb-6" />
              <p className="text-lg leading-relaxed text-[#6B7280]">
                CMC Formation Koudougou est un centre de formations professionnelles
                basé à Koudougou, au Burkina Faso. Le centre accompagne les jeunes,
                les professionnels et les personnes en reconversion dans
                l&apos;acquisition de compétences pratiques.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Centre agréé",
                  "Formations orientées métiers",
                  "Paiement par tranches",
                  "Accessibilité",
                  "Compétences pratiques",
                  "Filières adaptées au marché",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>

          <SectionReveal className="mt-20">
            <h2 className="font-display text-center text-3xl font-bold">Notre parcours</h2>
            <div className="relative mx-auto mt-12 max-w-2xl">
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#1E3A5F] to-[#F97316]" />
              <div className="space-y-8">
                {timeline.map((item) => (
                  <div key={item.year} className="relative pl-10">
                    <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-4 border-white bg-[#1E3A5F] shadow" />
                    <span className="font-display text-xl font-bold text-[#F97316]">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-bold text-[#111827]">{item.title}</h3>
                    <p className="mt-1 text-sm text-[#6B7280]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <SectionReveal key={v.title} delay={i * 0.05}>
                <Card className="h-full rounded-3xl border-gray-200/80 shadow-md transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3A5F]/10">
                      <v.icon className="h-6 w-6 text-[#1E3A5F]" />
                    </div>
                    <CardTitle className="font-display text-[#1E3A5F]">{v.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-[#6B7280]">{v.text}</p>
                  </CardContent>
                </Card>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

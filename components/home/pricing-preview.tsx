import Link from "next/link";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatFCFA } from "@/lib/utils";

const tiers = [
  {
    title: "Formations commerciales",
    price: "250 000 FCFA",
    duration: "06 à 08 mois",
    note: "Secrétariat, comptabilité, commerce, logistique…",
  },
  {
    title: "Formations techniques",
    price: "450 000 – 650 000 FCFA",
    duration: "06 à 12 mois",
    note: "Mines, électricité, HSE, mécanique…",
  },
  {
    title: "Conduite d'engins lourds",
    price: "450 000 – 650 000 FCFA",
    duration: "04 mois",
    note: "Dumper, niveleuse, grue…",
  },
];

export function PricingPreview() {
  return (
    <section className="bg-[#1E3A5F] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Frais et facilités de paiement
            </h2>
            <p className="mt-4 text-white/80">
              Frais d&apos;inscription : {formatFCFA(25000)} — Paiement par
              tranches selon la formation.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <SectionReveal key={tier.title} delay={i * 0.05}>
              <Card className="h-full border-white/20 bg-white/10 text-white backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white">{tier.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-white/90">
                  <p className="text-2xl font-bold text-[#F97316]">{tier.price}</p>
                  <p>{tier.duration}</p>
                  <p className="text-sm text-white/70">{tier.note}</p>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="accent" size="lg" asChild>
            <Link href="/inscription">Voir les détails d&apos;inscription</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Briefcase, HardHat, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Badge } from "@/components/ui/badge";
import { formatFCFA } from "@/lib/utils";

interface PricingTier {
  icon: LucideIcon;
  title: string;
  price: number;
  priceMax?: number;
  duration: string;
  inscription: number;
  tranches: string;
  examples: string;
  accent: string;
  featured?: boolean;
}

const tiers: PricingTier[] = [
  {
    icon: Briefcase,
    title: "Commerce & services",
    price: 250000,
    duration: "06 à 08 mois",
    inscription: 25000,
    tranches: "3 × 75 000 FCFA",
    examples: "Secrétariat, comptabilité, logistique, informatique…",
    accent: "from-[#1E3A5F] to-[#2d5a87]",
  },
  {
    icon: HardHat,
    title: "Formations techniques",
    price: 450000,
    priceMax: 650000,
    duration: "06 à 12 mois",
    inscription: 25000,
    tranches: "4 tranches selon filière",
    examples: "Mines, électricité, HSE, mécanique, forage…",
    accent: "from-[#F97316] to-[#ea580c]",
    featured: true,
  },
  {
    icon: Truck,
    title: "Conduite d'engins lourds",
    price: 450000,
    priceMax: 650000,
    duration: "04 mois",
    inscription: 25000,
    tranches: "4 tranches selon engin",
    examples: "Dumper, niveleuse, grue, excavateur…",
    accent: "from-[#16A34A] to-[#15803d]",
  },
];

export function PricingTiers() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#111827] sm:text-4xl">
              Grille tarifaire
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[#6B7280]">
              Tarifs transparents. Toutes les formations incluent un certificat
              professionnel et un accompagnement pratique.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <SectionReveal key={tier.title} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  tier.featured
                    ? "border-[#F97316]/40 ring-2 ring-[#F97316]/20"
                    : "border-gray-200/80"
                }`}
              >
                {tier.featured && (
                  <div className="absolute right-4 top-4">
                    <Badge variant="accent">Le plus demandé</Badge>
                  </div>
                )}

                <div
                  className={`bg-gradient-to-br ${tier.accent} px-6 py-8 text-white`}
                >
                  <tier.icon className="h-10 w-10 text-white/90" />
                  <h3 className="mt-4 text-xl font-bold">{tier.title}</h3>
                  <div className="mt-4">
                    <p className="text-3xl font-extrabold tracking-tight">
                      {formatFCFA(tier.price)}
                      {tier.priceMax && (
                        <span className="text-lg font-semibold text-white/70">
                          {" "}
                          – {formatFCFA(tier.priceMax)}
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-white/70">{tier.duration}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="rounded-xl bg-[#F9FAFB] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                      Frais d&apos;inscription
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#1E3A5F]">
                      {formatFCFA(tier.inscription)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                      Tranches de paiement
                    </p>
                    <p className="mt-1 font-medium text-[#111827]">{tier.tranches}</p>
                  </div>
                  <div className="mt-auto border-t border-gray-100 pt-4">
                    <p className="text-sm text-[#6B7280]">{tier.examples}</p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { InscriptionForm } from "@/components/forms/inscription-form";
import { siteConfig } from "@/data/site";

const benefits = [
  "Centre agréé par les autorités",
  "Paiement flexible par tranches",
  "Formations 100 % orientées métiers",
  "Accompagnement personnalisé",
  "Certificat professionnel à la fin",
];

export function InscriptionFormSection() {
  return (
    <section className="py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          <SectionReveal className="lg:col-span-2">
            <div className="space-y-6 sm:space-y-8 lg:sticky lg:top-24">
              <div>
                <span className="inline-block rounded-full bg-[#F97316]/10 px-4 py-1.5 text-sm font-semibold text-[#c2410c]">
                  Demande d&apos;inscription
                </span>
                <h2 className="mt-4 text-3xl font-bold text-[#111827] sm:text-4xl">
                  Lancez votre inscription
                </h2>
                <p className="mt-4 leading-relaxed text-[#6B7280]">
                  Complétez le formulaire ci-contre. Notre équipe vous
                  recontactera rapidement sur WhatsApp pour finaliser votre
                  dossier.
                </p>
              </div>

              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                    <span className="text-[#111827]">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-md">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={siteConfig.buildingImage}
                    alt="CMC Formation Koudougou"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/90 via-[#1E3A5F]/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <ShieldCheck className="h-4 w-4 text-[#F97316]" />
                    Agrément {siteConfig.agrement}
                  </div>
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/90">
                    <Phone className="h-4 w-4" />
                    {siteConfig.phones[0]}
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xl sm:p-10">
              <div className="mb-8 border-b border-gray-100 pb-6">
                <h3 className="text-xl font-bold text-[#111827]">
                  Formulaire de demande
                </h3>
                <p className="mt-2 text-sm text-[#6B7280]">
                  Les champs marqués * sont obligatoires.
                </p>
              </div>
              <InscriptionForm />
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

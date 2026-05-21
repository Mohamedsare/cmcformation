"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formations } from "@/data/formations";
import { formatFCFA } from "@/lib/utils";

export function PaymentSimulator() {
  const [slug, setSlug] = useState("");

  const formation = useMemo(
    () => formations.find((f) => f.slug === slug),
    [slug]
  );

  return (
    <section className="bg-gradient-to-b from-[#F9FAFB] to-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="rounded-3xl border border-[#1E3A5F]/15 bg-white p-8 shadow-xl sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3A5F]/10">
                <Calculator className="h-6 w-6 text-[#1E3A5F]" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#111827]">
                  Simulateur de paiement
                </h2>
                <p className="text-sm text-[#6B7280]">
                  Visualisez les tranches selon la formation choisie
                </p>
              </div>
            </div>

            <div className="mt-8">
              <label className="mb-2 block text-sm font-semibold">Formation</label>
              <Select value={slug} onValueChange={setSlug}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Choisir une formation" />
                </SelectTrigger>
                <SelectContent>
                  {formations.map((f) => (
                    <SelectItem key={f.slug} value={f.slug}>
                      {f.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {formation && (
              <div className="mt-8 space-y-4">
                <div className="flex justify-between rounded-xl bg-[#1E3A5F] p-4 text-white">
                  <span>Coût total</span>
                  <span className="font-display text-xl font-bold">
                    {formatFCFA(formation.cost)}
                  </span>
                </div>
                <div className="flex justify-between rounded-xl bg-[#F97316]/10 p-4">
                  <span className="font-medium text-[#111827]">Inscription</span>
                  <span className="font-bold text-[#F97316]">
                    {formatFCFA(formation.inscription)}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#6B7280]">Tranches :</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {formation.tranches.map((t, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3"
                    >
                      <span className="text-sm text-[#6B7280]">Tranche {i + 1}</span>
                      <span className="font-semibold text-[#111827]">
                        {formatFCFA(t)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-center text-xs text-[#6B7280]">
                  Durée : {formation.duration}
                </p>
              </div>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

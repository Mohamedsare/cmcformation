"use client";

import { motion } from "framer-motion";
import { CreditCard, GraduationCap, ShieldCheck, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/data/site";
import { formatFCFA } from "@/lib/utils";

const highlights = [
  { icon: Wallet, label: "Inscription", value: formatFCFA(25000) },
  { icon: CreditCard, label: "Paiement", value: "Par tranches" },
  { icon: GraduationCap, label: "Durée", value: "04 à 12 mois" },
  { icon: ShieldCheck, label: "Agrément", value: siteConfig.agrement },
];

export function InscriptionHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1E3A5F] via-[#243f5f] to-[#111827] py-14 text-white sm:py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(249,115,22,0.15),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(22,163,74,0.1),_transparent_50%)]" />
      <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl" />
      <div className="absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-[#16A34A]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge className="mb-6 border-white/20 bg-white/10 text-white backdrop-blur">
            Inscription ouverte — Koudougou
          </Badge>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
            Frais &{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#EAB308] bg-clip-text text-transparent">
              Inscription
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl">
            Des formations accessibles avec paiement échelonné. Commencez votre
            parcours professionnel dès {formatFCFA(25000)} d&apos;inscription.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4"
        >
          {highlights.map((item, i) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm transition-colors hover:bg-white/10"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <item.icon className="mx-auto h-6 w-6 text-[#F97316]" />
              <p className="mt-2 text-xs font-medium uppercase tracking-wide text-white/60">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-bold text-white">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

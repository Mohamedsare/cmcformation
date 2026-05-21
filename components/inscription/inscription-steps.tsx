"use client";

import { FileText, MessageCircle, Send, UserCheck } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Remplir le formulaire",
    description: "Indiquez vos coordonnées et la formation souhaitée.",
  },
  {
    icon: Send,
    step: "02",
    title: "Envoyer la demande",
    description: "Validez pour préparer votre dossier d'inscription.",
  },
  {
    icon: MessageCircle,
    step: "03",
    title: "Finaliser sur WhatsApp",
    description: "Contactez le centre pour confirmer et planifier le démarrage.",
  },
  {
    icon: UserCheck,
    step: "04",
    title: "Commencer la formation",
    description: "Payez l'inscription et démarrez votre parcours professionnel.",
  },
];

export function InscriptionSteps() {
  return (
    <section className="border-y border-gray-200/80 bg-gradient-to-b from-[#F9FAFB] to-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <h2 className="text-center text-3xl font-bold text-[#111827]">
            Comment s&apos;inscrire ?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-[#6B7280]">
            Un processus simple en 4 étapes pour rejoindre CMC Formation.
          </p>
        </SectionReveal>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-12 hidden h-0.5 bg-gradient-to-r from-transparent via-[#1E3A5F]/20 to-transparent lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, i) => (
              <SectionReveal key={item.step} delay={i * 0.06}>
                <div className="relative text-center">
                  <div className="mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-md">
                    <span className="text-xs font-bold text-[#F97316]">
                      {item.step}
                    </span>
                    <item.icon className="mt-1 h-8 w-8 text-[#1E3A5F]" />
                  </div>
                  <h3 className="mt-5 font-bold text-[#111827]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                    {item.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

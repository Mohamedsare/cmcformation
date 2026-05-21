import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Button } from "@/components/ui/button";

export function InscriptionCta() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#1E3A5F] via-[#2d5a87] to-[#F97316] px-4 py-5 text-center text-white shadow-xl sm:rounded-3xl sm:bg-gradient-to-r sm:px-8 sm:py-7 lg:px-10">
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />

            <h2 className="font-display text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
              Prêt à vous former ?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-xs leading-snug text-white/90 sm:mt-2.5 sm:text-sm">
              Inscription à partir de 25 000 FCFA
              <span className="mt-0.5 block sm:inline sm:mt-0 sm:before:content-['_—_']">
                Places limitées par session
              </span>
            </p>

            <div className="mt-4 flex justify-center sm:mt-5">
              <Button
                size="lg"
                className="h-11 w-full max-w-xs bg-white text-sm font-semibold text-[#1E3A5F] shadow-lg hover:bg-white/95 sm:h-11 sm:w-auto sm:px-8"
                asChild
              >
                <Link href="/inscription" className="gap-2">
                  Demander une inscription
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

import { Quote } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    text: "Grâce à une formation pratique, j'ai mieux compris le métier que je voulais exercer.",
    author: "Apprenant — exemple visuel",
  },
  {
    text: "Les informations sont claires et l'inscription est simple.",
    author: "Parent — exemple visuel",
  },
  {
    text: "Le centre propose des filières adaptées aux réalités du marché.",
    author: "Professionnel — exemple visuel",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#111827]">Témoignages</h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Exemples visuels — non issus de vrais témoignages clients.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <SectionReveal key={t.author} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col justify-between p-6">
                  <Quote className="h-8 w-8 text-[#F97316]/40" />
                  <p className="my-4 text-[#111827] leading-relaxed italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <p className="text-sm font-medium text-[#6B7280]">{t.author}</p>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

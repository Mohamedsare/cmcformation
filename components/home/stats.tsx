"use client";

import { Award, Calendar, CreditCard, GraduationCap, type LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { SectionReveal } from "@/components/motion/section-reveal";
import { useSitePublicSettings } from "@/hooks/use-site-public-settings";
import type { SiteStatItem } from "@/lib/site-public/types";

const ICON_MAP: Record<SiteStatItem["icon"], LucideIcon> = {
  graduation: GraduationCap,
  calendar: Calendar,
  award: Award,
  credit: CreditCard,
};

export function Stats() {
  const settings = useSitePublicSettings();

  return (
    <section className="border-y border-gray-200/80 bg-white py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {settings.homeStats.map((stat, i) => {
          const Icon = ICON_MAP[stat.icon];
          return (
          <SectionReveal key={stat.label} delay={i * 0.05}>
            <div className="group rounded-2xl border border-gray-100 bg-[#F9FAFB] p-6 text-center transition-all hover:border-[#1E3A5F]/20 hover:shadow-md">
              <Icon className="mx-auto mb-3 h-8 w-8 text-[#F97316] transition-transform group-hover:scale-110" />
              <p className="font-display text-3xl font-bold text-[#1E3A5F]">
                {stat.prefix && <span className="text-xl">{stat.prefix}</span>}
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-[#6B7280]">{stat.label}</p>
            </div>
          </SectionReveal>
          );
        })}
      </div>
    </section>
  );
}

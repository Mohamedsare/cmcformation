import { BentoSection } from "@/components/home/bento-section";
import { ContactCta } from "@/components/home/contact-cta";
import { DomainsSection } from "@/components/home/domains-section";
import { Hero } from "@/components/home/hero";
import { InscriptionCta } from "@/components/home/inscription-cta";
import { PopularFormations } from "@/components/home/popular-formations";
import { PricingPreview } from "@/components/home/pricing-preview";
import { Stats } from "@/components/home/stats";
import { Testimonials } from "@/components/home/testimonials";
import { WhyChoose } from "@/components/home/why-choose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BentoSection />
      <Stats />
      <DomainsSection />
      <PopularFormations />
      <WhyChoose />
      <PricingPreview />
      <InscriptionCta />
      <Testimonials />
      <ContactCta />
    </>
  );
}

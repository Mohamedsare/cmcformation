import type { Metadata } from "next";
import { InscriptionFormSection } from "@/components/inscription/inscription-form-section";
import { InscriptionHero } from "@/components/inscription/inscription-hero";
import { InscriptionSteps } from "@/components/inscription/inscription-steps";
import { PaymentSimulator } from "@/components/inscription/payment-simulator";
import { PricingTiers } from "@/components/inscription/pricing-tiers";

export const metadata: Metadata = {
  title: "Frais & Inscription | CMC Formation Koudougou",
  description:
    "Consultez les frais de formation et demandez votre inscription à CMC Formation Koudougou.",
};

export default function InscriptionPage() {
  return (
    <>
      <InscriptionHero />
      <PricingTiers />
      <PaymentSimulator />
      <InscriptionSteps />
      <InscriptionFormSection />
    </>
  );
}

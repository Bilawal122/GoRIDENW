import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PricingTable } from "@/components/pricing/PricingTable";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent weekly pricing for every car in the Go Ride fleet. Insurance, maintenance and 24/7 breakdown cover all included. From £200/week.",
};

export default function PricingPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">Pricing</p>
        <h1 className="font-display uppercase mt-4 display-clamp">
          One weekly price.
          <br />
          <span className="text-[var(--brand-yellow-deep)]">No surprises.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-ink/70 text-lg leading-relaxed">
          Insurance, servicing, MOTs and 24/7 breakdown cover are baked into
          every rental. The weekly price is what you pay. Fuel and fines are
          on you — nothing else.
        </p>
      </Section>

      <Section spacing="md" className="bg-paper pb-24">
        <PricingTable />
      </Section>

      <CTABanner />
    </>
  );
}

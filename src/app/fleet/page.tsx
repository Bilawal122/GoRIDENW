import type { Metadata } from "next";
import { FleetGrid } from "@/components/fleet/FleetGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Fleet",
  description:
    "Every car in the Go Ride fleet: Toyota Prius, Corolla, C-HR, Hyundai Kona, Ioniq, BMW 5 Series and Mercedes E-Class. Fully insured, any council plated.",
};

export default function FleetPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">The fleet</p>
        <h1 className="font-display uppercase mt-4 display-clamp">
          Pick the car
          <br />
          <span className="text-[var(--brand-yellow-deep)]">that earns most.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-ink/70 text-lg leading-relaxed">
          Hybrids for efficiency, C-HRs for Uber Comfort, BMWs and Mercedes for
          Executive rates. Every car is automatic, fully insured and plated to
          your council.
        </p>
      </Section>

      <Section spacing="md" className="bg-paper pb-24">
        <FleetGrid />
      </Section>

      <CTABanner />
    </>
  );
}

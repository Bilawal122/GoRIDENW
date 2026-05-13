import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/hero/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";

// Below-the-fold sections are code-split. They still render in SSR
// (ssr is true by default), so SEO and first paint are preserved, but
// their JS hydrates separately rather than blocking initial interactivity.
const FleetTeaser = dynamic(() =>
  import("@/components/sections/FleetTeaser").then((m) => m.FleetTeaser)
);
const ProcessSteps = dynamic(() =>
  import("@/components/sections/ProcessSteps").then((m) => m.ProcessSteps)
);
const WhyGoRide = dynamic(() =>
  import("@/components/sections/WhyGoRide").then((m) => m.WhyGoRide)
);
const Testimonials = dynamic(() =>
  import("@/components/sections/Testimonials").then((m) => m.Testimonials)
);
const CTABanner = dynamic(() =>
  import("@/components/sections/CTABanner").then((m) => m.CTABanner)
);

export const metadata: Metadata = {
  title: "Go Ride — UK Private Hire Car Rental",
  description:
    "Weekly car rental for taxi drivers across the UK. Insurance, maintenance & 24/7 breakdown cover included. Any council plated. From £200/week.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <FleetTeaser />
      <ProcessSteps />
      <WhyGoRide />
      <Testimonials />
      <CTABanner />
    </>
  );
}

import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { RequirementsList } from "@/components/howitworks/RequirementsList";
import { FAQAccordion } from "@/components/howitworks/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Pick your car, enquire, get verified and plated, and drive away — usually within 24 hours. Eligibility, deposit and FAQs explained.",
};

export default function HowItWorksPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">The process</p>
        <h1 className="font-display uppercase mt-4 display-clamp">
          From enquiry
          <br />
          <span className="text-[var(--brand-yellow-deep)]">to earnings.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-ink/70 text-lg leading-relaxed">
          We've stripped the rental process down to what actually matters.
          Most drivers are on the road within 24 hours of their first message.
        </p>
      </Section>

      <ProcessSteps />

      <Section spacing="lg" className="bg-paper-dim">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink/55">What you'll need</p>
            <h2 className="font-display uppercase mt-3 display-sm">
              Driver requirements.
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 text-ink/70 leading-relaxed">
            Standard private hire eligibility. Bring these to our Rochdale
            base and we'll have you plated, insured and driving the same day.
          </p>
        </div>

        <RequirementsList />
      </Section>

      <Section spacing="lg" className="bg-paper">
        <div className="grid lg:grid-cols-12 gap-10 mb-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink/55">FAQ</p>
            <h2 className="font-display uppercase mt-3 display-sm">
              Questions, answered.
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 text-ink/70 leading-relaxed">
            Anything that comes up most. Still stuck? Pick up the phone or drop
            a WhatsApp — we're real people.
          </p>
        </div>

        <FAQAccordion />
      </Section>

      <CTABanner />
    </>
  );
}

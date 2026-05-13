import type { Metadata } from "next";
import { Suspense } from "react";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactCards } from "@/components/contact/ContactCards";
import { ContactMap } from "@/components/contact/ContactMap";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about renting a private hire car with Go Ride. Phone, WhatsApp, email or send an enquiry form. Based in Rochdale, serving drivers nationwide.",
};

export default function ContactPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">Get in touch</p>
        <h1 className="font-display uppercase mt-4 display-clamp">
          Let's get you
          <br />
          <span className="text-[var(--brand-yellow-deep)]">on the road.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-ink/70 text-lg leading-relaxed">
          Three ways to reach us — pick whichever is easiest. Most enquiries
          get a same-day reply during opening times.
        </p>
      </Section>

      <Section spacing="md" className="bg-paper pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <ContactCards />

            <div className="mt-8 rounded-2xl bg-paper-dim p-6">
              <p className="eyebrow text-ink/55">Opening hours</p>
              <dl className="mt-4 space-y-2 text-sm">
                {site.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-6">
                    <dt className="text-ink/70">{h.day}</dt>
                    <dd className="font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-paper border border-ink/10 p-6 md:p-8 lg:p-10">
              <h2 className="font-display uppercase text-3xl md:text-4xl leading-tight">
                Send an enquiry
              </h2>
              <p className="mt-3 text-sm text-ink/65">
                We'll get back to you within a few hours.
              </p>
              <div className="mt-6">
                <Suspense fallback={null}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section spacing="md" className="bg-paper pb-24">
        <ContactMap />
      </Section>
    </>
  );
}

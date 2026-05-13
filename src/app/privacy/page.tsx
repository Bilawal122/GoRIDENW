import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects your personal data under UK GDPR.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">Legal</p>
        <h1 className="font-display uppercase mt-4 display-sm">
          Privacy policy
        </h1>
        <p className="mt-4 text-sm text-ink/55">
          Last updated: 13 May 2026
        </p>
      </Section>

      <Section spacing="md" className="bg-paper pb-32">
        <article className="prose-style max-w-3xl space-y-8 text-ink/80 leading-relaxed">
          <p>
            This policy explains how {site.legalName} ("we", "us", "Go Ride")
            collects, uses and protects personal data when you visit our
            website or enquire about renting a vehicle. We are the data
            controller for the information you share with us.
          </p>

          <H2>What we collect</H2>
          <p>
            When you submit the enquiry form we collect your name, phone
            number, email address, and any optional details you provide
            (preferred car, council, intended start date, message). When you
            call or message us, we keep a record of that conversation for
            customer-service purposes.
          </p>
          <p>
            Our website uses essential cookies to function and analytics
            cookies to understand how visitors use the site (only if you
            accept). We do not use any third-party advertising cookies.
          </p>

          <H2>How we use it</H2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>To reply to your enquiry and arrange a rental.</li>
            <li>To prepare a rental agreement and run standard checks.</li>
            <li>To send transactional updates about your rental.</li>
            <li>
              To meet our legal obligations (e.g. council plating, insurance,
              tax).
            </li>
          </ul>
          <p>
            We will not use your details for marketing without your explicit
            consent.
          </p>

          <H2>Who we share it with</H2>
          <p>
            We share data only where strictly necessary — with our insurer,
            our plating authority, payment processors and any service
            providers (e.g. email delivery) that help us run the business.
            All providers are contractually required to protect your data.
          </p>

          <H2>How long we keep it</H2>
          <p>
            Enquiry data is kept for up to 24 months. Rental records are
            kept for 7 years to comply with HMRC requirements. You can
            request earlier deletion at any time.
          </p>

          <H2>Your rights</H2>
          <p>
            Under UK GDPR you have the right to access, correct, delete or
            export your data, and to object to how we use it. Contact us at{" "}
            <a
              href={`mailto:${site.contact.email}`}
              className="underline hover:text-[var(--brand-yellow-deep)]"
            >
              {site.contact.email}
            </a>{" "}
            and we'll respond within 30 days.
          </p>
          <p>
            You can also complain to the Information Commissioner's Office
            (ICO) at{" "}
            <a
              href="https://ico.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[var(--brand-yellow-deep)]"
            >
              ico.org.uk
            </a>
            .
          </p>

          <H2>Contact</H2>
          <p>
            {site.legalName}, {site.address.line1}, {site.address.region},{" "}
            {site.address.country}. Email:{" "}
            <a
              href={`mailto:${site.contact.email}`}
              className="underline hover:text-[var(--brand-yellow-deep)]"
            >
              {site.contact.email}
            </a>{" "}
            · Phone:{" "}
            <a
              href={`tel:${site.contact.phone}`}
              className="underline hover:text-[var(--brand-yellow-deep)]"
            >
              {site.contact.phoneDisplay}
            </a>
            .
          </p>

          <p className="text-xs text-ink/50 pt-6">
            This template is a reasonable starting point. Please have a
            solicitor review before publishing in production.
          </p>
        </article>
      </Section>
    </>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display uppercase text-2xl mt-10 mb-3 leading-tight text-ink">
      {children}
    </h2>
  );
}

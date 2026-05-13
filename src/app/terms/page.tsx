import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `Terms governing the use of ${site.url} and rental enquiries.`,
};

export default function TermsPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">Legal</p>
        <h1 className="font-display uppercase mt-4 display-sm">
          Terms of service
        </h1>
        <p className="mt-4 text-sm text-ink/55">
          Last updated: 13 May 2026
        </p>
      </Section>

      <Section spacing="md" className="bg-paper pb-32">
        <article className="max-w-3xl space-y-8 text-ink/80 leading-relaxed">
          <p>
            These terms govern your use of the {site.name} website and any
            rental enquiry you submit. They do not form the rental contract
            itself — that's a separate agreement signed when you collect
            your vehicle.
          </p>

          <H2>About us</H2>
          <p>
            {site.legalName} is a private hire car rental business based in{" "}
            {site.address.line1}, {site.address.region}, serving drivers
            across the UK.
          </p>

          <H2>Using this website</H2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Information is provided in good faith but for guidance only.</li>
            <li>
              Prices on the site are indicative and subject to confirmation at
              the time of rental.
            </li>
            <li>Availability changes — we cannot guarantee a specific vehicle.</li>
            <li>
              You must not misuse the site (attempt to interfere with it,
              probe for vulnerabilities, scrape commercially, etc.).
            </li>
          </ul>

          <H2>Enquiries</H2>
          <p>
            Submitting an enquiry does not create a contract. We will
            respond and, if we both agree to proceed, you'll receive a
            written rental agreement to sign before driving.
          </p>

          <H2>Rental agreement</H2>
          <p>
            Each rental is governed by a separate written agreement which
            covers eligibility, deposit, insurance excess, mileage,
            maintenance obligations, cancellation, and damage liability.
            Full terms will be supplied before you sign.
          </p>

          <H2>Liability</H2>
          <p>
            To the extent permitted by law, we exclude all liability for
            loss or damage arising from your use of this website. Nothing
            in these terms excludes liability that cannot be excluded under
            UK law (e.g. for fraud or personal injury caused by negligence).
          </p>

          <H2>Changes</H2>
          <p>
            We may update these terms from time to time. The "last updated"
            date above shows when. Continued use of the site after a change
            means acceptance of the new terms.
          </p>

          <H2>Law and jurisdiction</H2>
          <p>
            These terms are governed by the laws of England and Wales. Any
            disputes will be resolved in the courts of England and Wales.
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

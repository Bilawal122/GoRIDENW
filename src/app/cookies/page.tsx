import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: `How ${site.name} uses cookies and how you can control them.`,
};

export default function CookiesPage() {
  return (
    <>
      <Section spacing="md" className="bg-paper pt-40 md:pt-44 pb-6">
        <p className="eyebrow text-ink/55">Legal</p>
        <h1 className="font-display uppercase mt-4 display-sm">
          Cookie policy
        </h1>
        <p className="mt-4 text-sm text-ink/55">Last updated: 13 May 2026</p>
      </Section>

      <Section spacing="md" className="bg-paper pb-32">
        <article className="max-w-3xl space-y-8 text-ink/80 leading-relaxed">
          <p>
            Like most websites, {site.name} uses small text files called
            cookies to make the site work and to understand how visitors
            use it.
          </p>

          <H2>What we use</H2>
          <table className="w-full mt-4 text-sm border border-ink/10 rounded-lg overflow-hidden">
            <thead className="bg-ink text-paper text-xs uppercase tracking-[0.12em]">
              <tr>
                <th className="px-4 py-2 text-left">Cookie</th>
                <th className="px-4 py-2 text-left">Purpose</th>
                <th className="px-4 py-2 text-left">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-ink/10">
                <td className="px-4 py-3 font-medium">Session essentials</td>
                <td className="px-4 py-3">
                  Keep the site working (forms, navigation).
                </td>
                <td className="px-4 py-3">Session</td>
              </tr>
              <tr className="border-t border-ink/10">
                <td className="px-4 py-3 font-medium">goride-cookies-v1</td>
                <td className="px-4 py-3">
                  Remembers your cookie preference.
                </td>
                <td className="px-4 py-3">12 months</td>
              </tr>
              <tr className="border-t border-ink/10">
                <td className="px-4 py-3 font-medium">goride-loaded-v1</td>
                <td className="px-4 py-3">
                  Stops the intro loader showing again in the same session.
                </td>
                <td className="px-4 py-3">Session</td>
              </tr>
            </tbody>
          </table>

          <H2>Controlling cookies</H2>
          <p>
            You can accept or decline non-essential cookies via the banner
            shown on your first visit. You can also clear cookies in your
            browser settings at any time.
          </p>

          <H2>Contact</H2>
          <p>
            Questions about cookies? Email{" "}
            <a
              href={`mailto:${site.contact.email}`}
              className="underline hover:text-[var(--brand-yellow-deep)]"
            >
              {site.contact.email}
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

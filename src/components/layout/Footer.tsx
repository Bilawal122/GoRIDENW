import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      {...props}
    >
      <path d="M22 12a10 10 0 1 0-11.6 9.87v-6.98H7.9V12h2.5V9.8c0-2.47 1.47-3.83 3.7-3.83 1.07 0 2.2.2 2.2.2v2.4h-1.24c-1.22 0-1.6.76-1.6 1.55V12h2.72l-.43 2.9h-2.29v6.97A10 10 0 0 0 22 12z" />
    </svg>
  );
}
import {
  site,
  navItems,
  telLink,
  mailtoLink,
  whatsappLink,
} from "@/lib/site";

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 noise-overlay" aria-hidden />

      {/* Mega heading */}
      <div className="container-page pt-24 pb-12 md:pt-32 md:pb-16 relative">
        <p className="eyebrow text-paper/60">Ready when you are</p>
        <h2 className="font-display uppercase mt-4 text-[clamp(3rem,12vw,11rem)] leading-[0.85] tracking-tight">
          Go <span className="text-[var(--brand-yellow)]">Further.</span>
        </h2>
      </div>

      <div className="container-page grid gap-12 lg:grid-cols-12 pb-16 relative">
        {/* Contact */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="eyebrow text-paper/60">Get in touch</p>
            <h3 className="font-display uppercase text-3xl mt-3 leading-tight">
              Talk to a real human in Rochdale
            </h3>
          </div>
          <div className="space-y-3 text-paper/80">
            <a
              href={telLink}
              className="group/link flex items-center gap-3 hover:text-paper"
            >
              <Phone className="h-4 w-4 text-[var(--brand-yellow)]" />
              <span className="border-b border-transparent group-hover/link:border-paper/40">
                {site.contact.phoneDisplay}
              </span>
            </a>
            <a
              href={mailtoLink}
              className="group/link flex items-center gap-3 hover:text-paper"
            >
              <Mail className="h-4 w-4 text-[var(--brand-yellow)]" />
              <span className="border-b border-transparent group-hover/link:border-paper/40">
                {site.contact.email}
              </span>
            </a>
            <p className="flex items-center gap-3 text-paper/80">
              <MapPin className="h-4 w-4 text-[var(--brand-yellow)]" />
              {site.address.line1}, {site.address.region},{" "}
              {site.address.country}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={whatsappLink("Hi Go Ride — I'd like to enquire about renting.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-yellow)] px-5 h-11 text-ink text-sm font-medium uppercase tracking-[0.1em] hover:bg-[var(--brand-yellow-glow)] transition-colors"
            >
              WhatsApp us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 h-11 text-sm font-medium uppercase tracking-[0.1em] hover:border-paper transition-colors"
            >
              Send a message
            </Link>
          </div>
        </div>

        {/* Sitemap */}
        <div className="lg:col-span-3">
          <p className="eyebrow text-paper/60">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display uppercase text-2xl text-paper/85 hover:text-[var(--brand-yellow)] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours + social */}
        <div className="lg:col-span-4 space-y-6">
          <div>
            <p className="eyebrow text-paper/60">Opening hours</p>
            <dl className="mt-4 space-y-2 text-sm text-paper/80">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6">
                  <dt>{h.day}</dt>
                  <dd className="text-paper">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="eyebrow text-paper/60">Follow</p>
            <div className="mt-4 flex gap-2">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] transition-colors"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page border-t border-paper/10 py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-paper/55 relative">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <ul className="flex gap-5">
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="hover:text-paper transition-colors uppercase tracking-[0.12em]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

"use client";

import { motion } from "motion/react";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { site, telLink, mailtoLink, whatsappLink } from "@/lib/site";

const cards = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.contact.phoneDisplay,
    sub: "Fastest reply",
    href: whatsappLink(`Hi ${site.name} — I'd like to enquire about renting.`),
    external: true,
    accent: "bg-[#25D366] text-white",
  },
  {
    icon: Phone,
    label: "Call",
    value: site.contact.phoneDisplay,
    sub: "Mon–Fri 08:00–20:00",
    href: telLink,
    accent: "bg-ink text-paper",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.contact.email,
    sub: "Replies within hours",
    href: mailtoLink,
    accent: "bg-paper-dim text-ink border border-ink/15",
  },
] as const;

export function ContactCards() {
  return (
    <div className="space-y-3">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <motion.a
            key={c.label}
            href={c.href}
            target={"external" in c && c.external ? "_blank" : undefined}
            rel={"external" in c && c.external ? "noopener noreferrer" : undefined}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.6,
              delay: 0.08 * i,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group/contact flex items-center gap-4 rounded-2xl bg-paper border border-ink/10 p-4 hover:border-ink/30 hover:translate-x-1 transition-all"
          >
            <span
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.accent}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-[0.18em] text-ink/55">
                {c.label}
              </p>
              <p className="font-medium truncate">{c.value}</p>
              <p className="text-xs text-ink/55 mt-0.5">{c.sub}</p>
            </div>
            <span className="text-2xl text-ink/35 group-hover/contact:text-ink transition-colors">
              →
            </span>
          </motion.a>
        );
      })}
      <div className="flex items-start gap-4 rounded-2xl bg-ink text-paper p-5">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-yellow)] text-ink">
          <MapPin className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-paper/55">
            Visit us
          </p>
          <p className="font-medium">
            {site.address.line1}, {site.address.region}
          </p>
          <p className="text-xs text-paper/55 mt-0.5">By appointment</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { motion } from "motion/react";
import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { site, telLink, whatsappLink } from "@/lib/site";

export function CTABanner() {
  return (
    <Section spacing="lg" className="bg-paper">
      <div className="relative isolate overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-[var(--brand-yellow)] p-8 md:p-16 lg:p-24">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display uppercase leading-[0.88] text-[clamp(2.5rem,8vw,7rem)]"
        >
          Ready to <br className="md:hidden" />
          <span className="italic">Go Further?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.15,
          }}
          className="mt-6 max-w-xl text-ink/80 text-lg leading-relaxed"
        >
          Pick up the phone, drop a WhatsApp, or fill in the form. We'll have
          a car plated and ready faster than you'd expect.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.25,
          }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link
            href="/contact"
            className="group/cta inline-flex items-center gap-2 h-14 rounded-full bg-ink text-paper px-7 text-sm uppercase tracking-[0.12em] font-medium hover:bg-ink-soft transition-colors"
          >
            Enquire online
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:rotate-45" />
          </Link>
          <a
            href={telLink}
            className="inline-flex items-center gap-2 h-14 rounded-full bg-paper text-ink px-7 text-sm uppercase tracking-[0.12em] font-medium hover:bg-paper-dim transition-colors"
          >
            <Phone className="h-4 w-4" />
            {site.contact.phoneDisplay}
          </a>
          <a
            href={whatsappLink(`Hi ${site.name} — I'd like to enquire about renting.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-14 rounded-full border-2 border-ink text-ink px-7 text-sm uppercase tracking-[0.12em] font-medium hover:bg-ink hover:text-paper transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </motion.div>

        {/* Decorative slanted plates */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-12 -right-10 font-display uppercase text-[clamp(6rem,22vw,18rem)] leading-none text-ink/5 select-none"
        >
          Go Ride
        </div>
      </div>
    </Section>
  );
}

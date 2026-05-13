"use client";

import { Star } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Marquee } from "@/components/ui/Marquee";
import { testimonials, googleSummary } from "@/lib/testimonials";

export function Testimonials() {
  return (
    <Section spacing="lg" className="bg-ink text-paper overflow-hidden" bleed>
      <div className="container-page grid lg:grid-cols-12 gap-12 items-end mb-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-paper/55">Driver stories</p>
          <h2 className="font-display uppercase mt-3 display-sm">
            They drive.
            <br />
            <span className="text-[var(--brand-yellow)]">They tell others.</span>
          </h2>
        </div>
        <div className="lg:col-span-5 flex items-center gap-4">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-5 w-5 text-[var(--brand-yellow)] fill-[var(--brand-yellow)]"
              />
            ))}
          </div>
          <div>
            <p className="font-display text-2xl uppercase leading-none">
              {googleSummary.rating}/5
            </p>
            <p className="text-xs text-paper/55 uppercase tracking-[0.12em] mt-1">
              {googleSummary.reviewCount} Google reviews
            </p>
          </div>
        </div>
      </div>

      <Marquee speed={70}>
        {testimonials.map((t, i) => (
          <figure
            key={i}
            className="w-[88vw] sm:w-[420px] shrink-0 rounded-3xl bg-ink-soft border border-paper/10 p-7 flex flex-col h-full"
          >
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 text-[var(--brand-yellow)] fill-[var(--brand-yellow)]"
                />
              ))}
            </div>
            <blockquote className="text-lg leading-relaxed flex-1">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-paper/10">
              <p className="font-medium">{t.author}</p>
              <p className="text-xs text-paper/55 uppercase tracking-[0.1em] mt-1">
                {t.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </Section>
  );
}

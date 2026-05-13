"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { cars } from "@/lib/cars";

const teaserCars = cars.slice(0, 5);

export function FleetTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-32%"]);

  return (
    <Section spacing="lg" className="bg-ink text-paper" bleed>
      <div className="container-page mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow text-paper/55">The fleet</p>
          <h2 className="font-display uppercase mt-3 display-sm leading-[0.92]">
            Pick a car.
            <br />
            <span className="text-[var(--brand-yellow)]">Plate it.</span> Drive
            it.
          </h2>
        </div>
        <p className="md:max-w-sm text-paper/70">
          From efficient hybrids to executive saloons. Every car is automatic,
          fully insured and ready for any UK council.
        </p>
      </div>

      <div ref={ref} className="relative">
        <motion.div
          style={{ x }}
          className="flex gap-6 will-change-transform pl-6 md:pl-12"
        >
          {teaserCars.map((c) => (
            <Link
              key={c.id}
              href={`/contact?car=${c.id}`}
              className="group/car shrink-0 w-[78vw] sm:w-[420px] aspect-[4/5] rounded-3xl overflow-hidden relative isolate bg-ink-soft border border-paper/10 hover:border-[var(--brand-yellow)] transition-colors duration-500"
            >
              {/* Background photo */}
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 80vw, 420px"
                className="object-cover transition-transform duration-700 group-hover/car:scale-[1.06]"
                priority={false}
              />

              {/* Dark gradient overlay top + bottom for legibility */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/10 to-ink/85 pointer-events-none"
              />

              <div className="absolute top-5 left-5 right-5 flex items-start justify-between z-10">
                <div>
                  <p className="eyebrow text-paper/65">{c.categoryLabel}</p>
                  <h3 className="font-display uppercase text-3xl leading-none mt-2 drop-shadow-md">
                    {c.shortName}
                  </h3>
                </div>
                <div className="slanted-plate-yellow text-xs shadow-lg">
                  <span>£{c.pricePerWeek}/wk</span>
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between z-10">
                <p className="text-xs text-paper/75 uppercase tracking-[0.12em]">
                  {c.fuel} • {c.seats} seats
                </p>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-yellow)] text-ink transition-transform duration-500 group-hover/car:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>

      <div className="container-page mt-12 flex justify-center">
        <Link
          href="/fleet"
          className="group/all inline-flex items-center gap-3 text-paper hover:text-[var(--brand-yellow)] transition-colors"
        >
          <span className="font-display uppercase text-3xl">
            See full fleet
          </span>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-paper/30 group-hover/all:bg-[var(--brand-yellow)] group-hover/all:text-ink group-hover/all:border-[var(--brand-yellow)] transition-all">
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover/all:rotate-45" />
          </span>
        </Link>
      </div>
    </Section>
  );
}

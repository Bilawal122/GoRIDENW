"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Cog,
  Infinity as InfinityIcon,
  Shield,
  Wrench,
  PhoneCall,
  CalendarClock,
} from "lucide-react";
import { Section } from "@/components/ui/Section";

const services = [
  {
    icon: Cog,
    title: "All automatic",
    body: "Hybrid and petrol-hybrid automatics across the fleet — easier on the legs over long shifts.",
  },
  {
    icon: InfinityIcon,
    title: "Unlimited miles",
    body: "No mileage caps. Drive as far as your earnings need to take you, every single week.",
  },
  {
    icon: Shield,
    title: "Insurance included",
    body: "Fully comprehensive private hire insurance, baked into the weekly rate. No top-ups.",
  },
  {
    icon: Wrench,
    title: "Full maintenance",
    body: "Servicing, MOTs and consumables handled. You drive — we keep the car ready.",
  },
  {
    icon: PhoneCall,
    title: "24/7 breakdown",
    body: "Nationwide breakdown cover, day or night. One number, real people, fast recovery.",
  },
  {
    icon: CalendarClock,
    title: "Flexible weekly terms",
    body: "Minimum one week. After that, cancel any week with 7 days notice. No lock-ins.",
  },
] as const;

export function ServicesGrid() {
  return (
    <Section spacing="lg" className="bg-paper">
      <header className="grid lg:grid-cols-12 gap-8 mb-14">
        <div className="lg:col-span-5">
          <p className="eyebrow text-ink/55">What you get</p>
          <h2 className="font-display uppercase mt-3 display-sm">
            Everything <span className="text-[var(--brand-yellow-deep)]">in</span>.
            <br />
            Nothing hidden.
          </h2>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 text-ink/75 max-w-xl leading-relaxed pt-2">
          <p>
            One weekly price covers insurance, maintenance and breakdown.
            Walk in, plate up, drive out — and keep more of what you earn.
          </p>
        </div>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 rounded-2xl overflow-hidden">
        {services.map((s, i) => (
          <ServiceCard key={s.title} {...s} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  body,
  index,
}: {
  icon: typeof Cog;
  title: string;
  body: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.8,
        delay: 0.06 * index,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group/card relative bg-paper hover:bg-ink transition-colors duration-500 p-7 sm:p-9 min-h-[240px] flex flex-col"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper group-hover/card:bg-[var(--brand-yellow)] group-hover/card:text-ink transition-colors duration-500">
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-xs uppercase tracking-[0.18em] text-ink/40 group-hover/card:text-paper/50 transition-colors">
          0{index + 1}
        </span>
      </div>
      <h3 className="font-display uppercase mt-6 text-2xl leading-tight text-ink group-hover/card:text-paper transition-colors">
        {title}
      </h3>
      <p className="mt-3 text-sm text-ink/65 group-hover/card:text-paper/70 transition-colors leading-relaxed">
        {body}
      </p>
    </motion.div>
  );
}

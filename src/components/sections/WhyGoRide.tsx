"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion, animate } from "motion/react";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

const stats = [
  { value: site.stats.yearsOperating, suffix: "+", label: "Years operating" },
  { value: site.stats.carsInFleet, suffix: "+", label: "Cars in fleet" },
  { value: site.stats.councilsCovered, suffix: "+", label: "Councils plated" },
  { value: site.stats.driversServed, suffix: "+", label: "Drivers served" },
];

export function WhyGoRide() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <Section spacing="lg" className="bg-paper-dim">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow text-ink/55">Why Go Ride</p>
          <h2 className="font-display uppercase mt-3 display-sm">
            Built by drivers,
            <br />
            <span className="text-[var(--brand-yellow-deep)]">for drivers.</span>
          </h2>
          <p className="mt-6 text-ink/75 leading-relaxed max-w-md">
            We know what a bad rental day looks like — sat in a depot waiting
            for paperwork, watching fares pass you by. That's why we built Go
            Ride: faster turnarounds, cleaner cars, and a phone that's actually
            answered.
          </p>
        </div>

        <div ref={ref} className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <StatCard
              key={s.label}
              {...s}
              start={inView}
              delay={0.1 * i}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

function StatCard({
  value,
  suffix,
  label,
  start,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
  delay: number;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    const controls = animate(0, value, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [start, value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative isolate rounded-3xl bg-paper border border-ink/8 p-6 md:p-8 overflow-hidden hover:border-ink/25 transition-colors"
    >
      <div
        aria-hidden
        className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-[var(--brand-yellow)] opacity-15 blur-2xl"
      />
      <p className="font-display uppercase text-5xl md:text-6xl leading-none">
        {display.toLocaleString("en-GB")}
        <span className="text-[var(--brand-yellow-deep)]">{suffix}</span>
      </p>
      <p className="mt-3 text-xs uppercase tracking-[0.15em] text-ink/55">
        {label}
      </p>
    </motion.div>
  );
}

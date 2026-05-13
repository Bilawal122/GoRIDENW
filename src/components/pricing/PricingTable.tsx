"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { cars } from "@/lib/cars";

const included = [
  "Fully comprehensive private hire insurance",
  "All servicing, MOTs and consumables",
  "24/7 UK-wide breakdown recovery",
  "Council plating for any UK authority",
  "Unlimited mileage",
  "Replacement vehicle while yours is in for repair",
];

const notIncluded = [
  "Fuel — driver covers their own",
  "Traffic and parking fines",
  "Insurance excess in the event of an at-fault claim",
  "Council badge fees (driver pays their own)",
];

export function PricingTable() {
  return (
    <>
      <div className="rounded-3xl overflow-hidden border border-ink/10 bg-paper">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-ink text-paper text-xs uppercase tracking-[0.15em] font-medium">
          <span className="col-span-4">Vehicle</span>
          <span className="col-span-2">Category</span>
          <span className="col-span-2">Fuel</span>
          <span className="col-span-2">Deposit</span>
          <span className="col-span-2 text-right">Weekly</span>
        </div>

        <ul>
          {cars.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: 0.04 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-12 gap-3 md:gap-4 items-baseline px-6 py-5 border-t border-ink/8 hover:bg-paper-dim/50 transition-colors"
            >
              <div className="col-span-12 md:col-span-4">
                <p className="font-display uppercase text-2xl leading-tight">
                  {c.name}
                </p>
                {c.uberTier && (
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-ink/55">
                    {c.uberTier} ready
                  </p>
                )}
              </div>
              <div className="col-span-6 md:col-span-2 text-sm text-ink/70">
                {c.categoryLabel}
              </div>
              <div className="col-span-6 md:col-span-2 text-sm text-ink/70">
                {c.fuel}
              </div>
              <div className="col-span-6 md:col-span-2 text-sm text-ink/70">
                £{c.deposit}
              </div>
              <div className="col-span-6 md:col-span-2 md:text-right">
                <Link
                  href={`/contact?car=${c.id}`}
                  className="inline-flex items-baseline gap-1 font-display uppercase text-3xl md:text-4xl leading-none hover:text-[var(--brand-yellow-deep)] transition-colors"
                >
                  £{c.pricePerWeek}
                  <span className="text-xs tracking-[0.15em] uppercase text-ink/55 ml-1">
                    /wk
                  </span>
                </Link>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="mt-16 grid lg:grid-cols-2 gap-6 lg:gap-10">
        <div className="rounded-3xl bg-paper border border-ink/10 p-7 md:p-9">
          <p className="eyebrow text-ink/55">All in</p>
          <h3 className="font-display uppercase text-3xl mt-3 leading-tight">
            What's included
          </h3>
          <ul className="mt-6 space-y-3">
            {included.map((i) => (
              <li key={i} className="flex gap-3 text-ink/80">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand-yellow)] text-ink">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed">{i}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-ink text-paper p-7 md:p-9">
          <p className="eyebrow text-paper/55">Transparent</p>
          <h3 className="font-display uppercase text-3xl mt-3 leading-tight">
            What's not included
          </h3>
          <ul className="mt-6 space-y-3">
            {notIncluded.map((i) => (
              <li key={i} className="flex gap-3 text-paper/80">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper/10 text-paper">
                  <X className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

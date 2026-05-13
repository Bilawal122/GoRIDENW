"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { requirements } from "@/lib/requirements";

export function RequirementsList() {
  return (
    <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
      {requirements.map((r, i) => (
        <motion.div
          key={r.title}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            delay: 0.05 * i,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="rounded-2xl bg-paper border border-ink/10 p-6 hover:border-ink/25 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-yellow)] text-ink">
              <Check className="h-4 w-4" />
            </span>
            <h3 className="font-display uppercase text-xl leading-tight">
              {r.title}
            </h3>
          </div>
          <p className="mt-4 text-sm text-ink/70 leading-relaxed">{r.body}</p>
        </motion.div>
      ))}
    </div>
  );
}

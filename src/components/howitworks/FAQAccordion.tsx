"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/faqs";

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-ink/12 border-y border-ink/12">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 md:py-7 text-left group/q"
              aria-expanded={isOpen}
            >
              <span className="font-display uppercase text-2xl md:text-3xl leading-tight group-hover/q:text-[var(--brand-yellow-deep)] transition-colors">
                {f.q}
              </span>
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 group-hover/q:border-ink transition-all duration-500 ${
                  isOpen ? "rotate-45 bg-ink text-paper border-ink" : ""
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-7 text-ink/75 max-w-3xl leading-relaxed">
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

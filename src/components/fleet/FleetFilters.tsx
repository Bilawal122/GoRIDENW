"use client";

import { motion } from "motion/react";
import { carCategories } from "@/lib/cars";
import { cn } from "@/lib/cn";

type Props = {
  active: string;
  onChange: (id: string) => void;
};

export function FleetFilters({ active, onChange }: Props) {
  return (
    <div role="tablist" className="flex flex-wrap gap-2">
      {carCategories.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(c.id)}
            className={cn(
              "relative inline-flex items-center h-11 px-5 rounded-full text-xs uppercase tracking-[0.12em] font-medium transition-colors",
              isActive ? "text-ink" : "text-ink/55 hover:text-ink"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-[var(--brand-yellow)]"
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 28,
                }}
              />
            )}
            <span className="relative z-10">{c.label}</span>
          </button>
        );
      })}
    </div>
  );
}

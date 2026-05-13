"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cars } from "@/lib/cars";
import { FleetCard } from "./FleetCard";
import { FleetFilters } from "./FleetFilters";

export function FleetGrid() {
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(
    () => (active === "all" ? cars : cars.filter((c) => c.category === active)),
    [active]
  );

  return (
    <>
      <FleetFilters active={active} onChange={setActive} />

      <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.55,
                delay: 0.04 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <FleetCard car={c} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-ink/55">
          No cars in this category right now. Get in touch and we'll source one.
        </p>
      )}
    </>
  );
}

"use client";

import { type ReactNode, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const easeExpo = [0.76, 0, 0.24, 1] as const;

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    // Reset to top instantly on route change, before the new page mounts
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: easeExpo }}
        className="will-change-transform"
      >
        {children}
      </motion.div>

      {/* Sweeping mask overlay */}
      <motion.div
        key={`mask-${pathname}`}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] origin-bottom bg-ink"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.85, ease: easeExpo }}
      />
    </AnimatePresence>
  );
}

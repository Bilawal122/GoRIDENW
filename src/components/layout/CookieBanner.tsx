"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";

const STORAGE_KEY = "goride-cookies-v1";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) {
      const t = setTimeout(() => setOpen(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setOpen(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, "declined");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cookies"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[60] rounded-2xl bg-ink text-paper shadow-2xl border border-paper/10 p-5"
        >
          <h3 className="font-display uppercase text-lg leading-tight">
            We use cookies
          </h3>
          <p className="mt-2 text-sm text-paper/75">
            We use essential cookies to make this site work, and analytics
            cookies to understand how visitors use it. Read our{" "}
            <Link href="/cookies" className="underline hover:text-[var(--brand-yellow)]">
              cookie policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={accept}
              className="flex-1 h-10 rounded-full bg-[var(--brand-yellow)] text-ink text-xs uppercase tracking-[0.12em] font-medium hover:bg-[var(--brand-yellow-glow)] transition-colors"
            >
              Accept all
            </button>
            <button
              onClick={decline}
              className="flex-1 h-10 rounded-full border border-paper/25 text-xs uppercase tracking-[0.12em] hover:border-paper transition-colors"
            >
              Essential only
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

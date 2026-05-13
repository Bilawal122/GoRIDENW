"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const STORAGE_KEY = "goride-loaded-v1";
const easeExpo = [0.76, 0, 0.24, 1] as const;

export function Loader() {
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setMounted(true);
    const seen = sessionStorage.getItem(STORAGE_KEY);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!seen && !reduceMotion) {
      setShow(true);
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        sessionStorage.setItem(STORAGE_KEY, "1");
        setShow(false);
        document.body.style.overflow = "";
      }, 1900);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink text-paper"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: easeExpo }}
        >
          <div className="relative overflow-hidden">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: easeExpo }}
              className="font-display uppercase text-[clamp(3rem,12vw,8rem)] leading-none tracking-tight"
            >
              <span>Go</span>
              <span className="text-[var(--brand-yellow)]">Ride</span>
            </motion.div>
          </div>

          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 h-[2px] w-40 bg-paper/15 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <motion.div
              className="h-full bg-[var(--brand-yellow)]"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

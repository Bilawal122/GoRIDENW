"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { frame, cancelFrame } from "motion/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Lenis is great on desktop trackpads/wheels but it intercepts native scroll
 * on touch devices, which feels worse than the OS-native scroll. We detect
 * touch + reduce-motion and bail out — rendering children directly.
 */
function shouldEnableLenis() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Pointer-coarse OR small viewport (mobile/tablet) → skip Lenis
  if (window.matchMedia("(pointer: coarse)").matches) return false;
  if (window.matchMedia("(max-width: 1024px)").matches) return false;
  return true;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    setEnabled(shouldEnableLenis());
  }, []);

  useEffect(() => {
    if (!enabled) return;

    function update(data: { timestamp: number }) {
      const time = data.timestamp;
      const lenis = lenisRef.current?.lenis;
      if (lenis) lenis.raf(time);
    }

    frame.update(update, true);

    const lenis = lenisRef.current?.lenis;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
    }
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelFrame(update);
      if (lenis) lenis.off("scroll", ScrollTrigger.update);
    };
  }, [enabled]);

  // SSR + first paint: render children plain. After mount we know if we want Lenis.
  if (enabled !== true) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.085,
        duration: 1.2,
        smoothWheel: true,
      }}
      ref={lenisRef}
    >
      {children}
    </ReactLenis>
  );
}

"use client";

import { useRef, useLayoutEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

type Props = {
  children: ReactNode;
  type?: "words" | "lines" | "chars";
  delay?: number;
  stagger?: number;
  className?: string;
  duration?: number;
};

export function SplitReveal({
  children,
  type = "lines",
  delay = 0,
  stagger = 0.06,
  className,
  duration = 1.1,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(ref.current, { opacity: 1 });
        return;
      }

      const split = new SplitText(ref.current, {
        type:
          type === "chars"
            ? "chars,words"
            : type === "words"
            ? "words"
            : "lines,words",
        linesClass: "split-line overflow-hidden",
      });

      const targets =
        type === "chars"
          ? split.chars
          : type === "words"
          ? split.words
          : split.lines;

      gsap.set(ref.current, { opacity: 1 });
      gsap.from(targets as gsap.TweenTarget, {
        yPercent: 100,
        opacity: 0,
        duration,
        delay,
        stagger,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: ref }
  );

  useLayoutEffect(() => {
    if (ref.current) {
      ref.current.style.opacity = "0";
    }
  }, []);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

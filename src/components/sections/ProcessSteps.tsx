"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "@/lib/requirements";
import { Section } from "@/components/ui/Section";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ProcessSteps() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!container.current) return;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      // Skip the scroll-tied animation on touch + small viewports — it conflicts
      // with native scrolling and the steps already look fine static there.
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const isSmall = window.matchMedia("(max-width: 1024px)").matches;
      if (reduce || isTouch || isSmall) return;

      const items = gsap.utils.toArray<HTMLElement>(".process-step");

      items.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0.15, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );

        gsap.to(`.process-num-${i}`, {
          backgroundColor: "var(--brand-yellow)",
          color: "var(--ink)",
          duration: 0.4,
          scrollTrigger: {
            trigger: step,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: container }
  );

  return (
    <Section spacing="lg" className="bg-paper">
      <div ref={container}>
        <header className="grid lg:grid-cols-12 gap-8 mb-12 md:mb-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink/55">How it works</p>
            <h2 className="font-display uppercase mt-3 display-sm">
              Four steps.
              <br />
              <span className="text-[var(--brand-yellow-deep)]">
                One drive away.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 max-w-xl text-ink/75 leading-relaxed pt-2">
            We've trimmed the rental process down to the four things that
            actually matter. Most drivers are on the road within 24 hours of
            their first enquiry.
          </p>
        </header>

        <ol className="space-y-2">
          {steps.map((step, i) => (
            <li
              key={step.n}
              className="process-step grid grid-cols-12 gap-4 items-baseline py-6 md:py-12 border-t border-ink/15"
            >
              <div className="col-span-12 md:col-span-3">
                <span
                  className={`process-num-${i} inline-flex items-center justify-center h-12 md:h-14 px-4 md:px-5 rounded-full bg-ink text-paper font-display text-xl md:text-2xl uppercase`}
                >
                  {step.n}
                </span>
              </div>
              <h3 className="col-span-12 md:col-span-4 font-display uppercase text-2xl md:text-4xl leading-[0.95]">
                {step.title}
              </h3>
              <p className="col-span-12 md:col-span-5 text-ink/70 leading-relaxed max-w-md">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

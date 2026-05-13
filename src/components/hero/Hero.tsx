"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowDown, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappLink, telLink, site } from "@/lib/site";

const HeroCar3D = dynamic(
  () => import("./HeroCar3D").then((m) => m.HeroCar3D),
  { ssr: false }
);

const easeExpo = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-paper pt-24 md:pt-32 pb-12 md:pb-16">
      {/* Background grid — hidden on mobile to save paint cost */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 hidden md:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, transparent 75%)",
        }}
      />

      {/* Yellow glow blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-40 w-[60vw] h-[60vw] rounded-full blur-[120px] opacity-40 md:opacity-50 -z-10"
        style={{
          background:
            "radial-gradient(circle, var(--brand-yellow) 0%, transparent 65%)",
        }}
      />

      <div className="container-page grid lg:grid-cols-12 gap-8 items-center min-h-[auto] lg:min-h-[80vh]">
        {/* Left column: copy */}
        <div className="lg:col-span-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeExpo, delay: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/60 backdrop-blur-md px-4 h-9 text-xs uppercase tracking-[0.15em] font-medium"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-yellow-deep)] animate-pulse" />
            Now plating for any UK council
          </motion.div>

          <h1 className="font-display uppercase mt-6 leading-[0.88] tracking-tight">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: easeExpo, delay: 0.5 }}
              className="block overflow-hidden"
            >
              <span className="block text-[clamp(2.5rem,7vw,6.5rem)]">
                Drive more.
              </span>
            </motion.span>
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: easeExpo, delay: 0.65 }}
              className="block overflow-hidden"
            >
              <span className="block text-[clamp(2.5rem,7vw,6.5rem)]">
                Earn more.
              </span>
            </motion.span>
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: easeExpo, delay: 0.8 }}
              className="block overflow-hidden"
            >
              <span className="block text-[clamp(2.5rem,7vw,6.5rem)] text-[var(--brand-yellow-deep)]">
                Rent smarter.
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeExpo, delay: 1 }}
            className="mt-6 md:mt-7 max-w-xl text-base md:text-lg text-ink/75 leading-relaxed"
          >
            Weekly private hire rentals with insurance, maintenance and 24/7
            breakdown cover included. From <strong>£200/week</strong>. Any
            council plated. Based in Rochdale, serving drivers nationwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeExpo, delay: 1.15 }}
            className="mt-7 md:mt-8 flex flex-wrap gap-3"
          >
            <Button href="/fleet" variant="ink" size="lg" withArrow>
              Browse the fleet
            </Button>
            <Button
              href={whatsappLink(
                `Hi ${site.name} — I'd like to enquire about renting.`
              )}
              variant="outline"
              size="lg"
              external
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: easeExpo, delay: 1.35 }}
            className="mt-8 md:mt-10 grid grid-cols-3 max-w-md gap-4 md:gap-6 border-t border-ink/10 pt-6"
          >
            <Stat n={`${site.stats.carsInFleet}+`} l="Cars in fleet" />
            <Stat n={`${site.stats.councilsCovered}+`} l="Councils plated" />
            <Stat n="24/7" l="Breakdown" />
          </motion.div>
        </div>

        {/* Right column: 3D car (desktop only via HeroCar3D's internal gate) */}
        <div className="lg:col-span-6 relative h-[320px] sm:h-[420px] lg:h-[640px]">
          <HeroCar3D />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-ink/55"
      >
        <span className="eyebrow text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>

      {/* Vertical phone strip — desktop only */}
      <Link
        href={telLink}
        className="absolute right-4 top-1/2 -translate-y-1/2 hidden xl:flex items-center gap-2 rotate-90 origin-right text-xs uppercase tracking-[0.2em] text-ink/55 hover:text-ink transition-colors"
      >
        <Phone className="h-3 w-3" />
        {site.contact.phoneDisplay}
      </Link>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="font-display text-2xl md:text-3xl uppercase leading-none">
        {n}
      </p>
      <p className="mt-1 text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-ink/55">
        {l}
      </p>
    </div>
  );
}

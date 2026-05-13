"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Gauge, Users, Fuel } from "lucide-react";
import type { Car } from "@/types/car";
import { cn } from "@/lib/cn";

export function FleetCard({ car }: { car: Car; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 5;
    const ry = (px - 0.5) * 5;
    el.style.transform = `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1400px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group/card relative isolate will-change-transform transition-transform duration-500 h-full"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl bg-paper border border-ink/8 h-full flex flex-col",
          "shadow-[0_8px_30px_-18px_rgba(0,0,0,0.12)]",
          "transition-[border-color,box-shadow] duration-500",
          "hover:border-ink/25 hover:shadow-[0_24px_60px_-22px_rgba(0,0,0,0.28)]"
        )}
      >
        {/* Banner photo */}
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-soft">
          <Image
            src={car.image}
            alt={car.name}
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover transition-transform duration-700 group-hover/card:scale-[1.06]"
          />
          {/* Gradient veil for legibility */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-ink/15 pointer-events-none"
          />
          {/* Top-row badges */}
          <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
            <span className="inline-flex items-center h-7 rounded-full bg-ink/80 backdrop-blur-md px-3 text-[10px] uppercase tracking-[0.15em] text-paper">
              {car.categoryLabel}
            </span>
            <span className="slanted-plate-yellow text-xs whitespace-nowrap shadow-lg">
              <span>£{car.pricePerWeek}/wk</span>
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display uppercase text-3xl md:text-[2rem] leading-[0.95]">
              {car.shortName}
            </h3>
            {car.uberTier && (
              <p className="text-[10px] uppercase tracking-[0.14em] text-ink/55 whitespace-nowrap">
                {car.uberTier}
              </p>
            )}
          </div>

          <p className="mt-3 text-sm text-ink/70 leading-relaxed flex-1">
            {car.description}
          </p>

          <ul className="mt-5 grid grid-cols-3 gap-2 text-[11px] uppercase tracking-[0.08em] text-ink/55">
            <li className="flex flex-col items-start gap-1 border-l-2 border-ink/10 pl-2.5">
              <Fuel className="h-3.5 w-3.5" />
              <span>{car.fuel}</span>
            </li>
            <li className="flex flex-col items-start gap-1 border-l-2 border-ink/10 pl-2.5">
              <Users className="h-3.5 w-3.5" />
              <span>{car.seats} seats</span>
            </li>
            <li className="flex flex-col items-start gap-1 border-l-2 border-ink/10 pl-2.5">
              <Gauge className="h-3.5 w-3.5" />
              <span>{car.mpg}</span>
            </li>
          </ul>

          <Link
            href={`/contact?car=${car.id}`}
            className="mt-6 inline-flex items-center justify-between gap-3 rounded-full bg-ink text-paper px-5 h-12 text-xs uppercase tracking-[0.12em] hover:bg-ink-soft transition-colors"
          >
            Enquire about the {car.shortName}
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-yellow)] text-ink transition-transform duration-300 group-hover/card:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

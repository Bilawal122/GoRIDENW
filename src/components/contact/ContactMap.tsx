"use client";

// Rochdale, Greater Manchester: approx 53.6136°N, 2.1610°W
// Using OpenStreetMap export iframe — no API key needed.
const bbox = "-2.20,53.60,-2.13,53.63";
const marker = "53.6136,-2.1610";
const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;

export function ContactMap() {
  return (
    <div className="relative rounded-3xl overflow-hidden border border-ink/10 bg-paper-dim aspect-[16/9] md:aspect-[2/1]">
      <iframe
        src={mapSrc}
        loading="lazy"
        title="Map showing Rochdale, Greater Manchester"
        className="absolute inset-0 h-full w-full"
        style={{ filter: "grayscale(0.5) contrast(0.95)" }}
      />
      <div className="absolute bottom-3 right-3 rounded-full bg-ink/85 text-paper text-[10px] uppercase tracking-[0.15em] px-3 py-1.5">
        Rochdale base
      </div>
    </div>
  );
}

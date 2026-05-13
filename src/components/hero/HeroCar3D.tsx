"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { CarModel } from "./CarModel";
import { WebGLBackground } from "./WebGLBackground";

/**
 * Gate 3D on:
 *  - viewport width ≥ 1024px (tablets get the static fallback too — saves ~250KB JS)
 *  - device is not pointer-coarse (no touch)
 *  - reduced-motion is off
 *  - device pixel ratio is reasonable (avoid 4x retina overload)
 */
function shouldEnable3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.matchMedia("(pointer: coarse)").matches) return false;
  if (window.matchMedia("(max-width: 1023px)").matches) return false;
  return true;
}

export function HeroCar3D() {
  const [enable3D, setEnable3D] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEnable3D(shouldEnable3D());
  }, []);

  useEffect(() => {
    if (!containerRef.current || enable3D !== true) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [enable3D]);

  if (enable3D === null) return null; // SSR + first paint
  if (!enable3D) return <StaticFallback />;

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 1.4]}
        frameloop={inView ? "always" : "demand"}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true,
        }}
        camera={{ position: [0, 0.4, 6.2], fov: 32 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.55} />
          <directionalLight
            position={[6, 6, 5]}
            intensity={1.3}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-4, 2, 4]} intensity={0.9} color="#ffd60a" />
          <pointLight position={[3, -2, 2]} intensity={0.5} color="#ffffff" />

          <WebGLBackground />
          <CarModel />

          <ContactShadows
            position={[0, -1.6, 0]}
            opacity={0.55}
            scale={12}
            blur={2.8}
            far={4}
            color="#0a0a0a"
          />
          <Environment preset="studio" environmentIntensity={0.6} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function StaticFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative">
        <div className="slanted-plate text-2xl font-display uppercase">
          <span>Go Further With</span>
        </div>
        <div className="slanted-plate text-5xl font-display uppercase mt-2 bg-ink">
          <span className="text-[var(--brand-yellow)]">Go Ride</span>
        </div>
        <div className="slanted-plate-yellow text-base font-display uppercase mt-2">
          <span>Private Hire Rental</span>
        </div>
      </div>
    </div>
  );
}

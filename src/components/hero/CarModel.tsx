"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useLenis } from "lenis/react";
import * as THREE from "three";

/**
 * BrandSculpture — a 3D realisation of the Go Ride logo's three stacked
 * slanted plates. Rotates with scroll + a slow idle spin.
 */
export function CarModel() {
  const group = useRef<THREE.Group>(null);
  const lenis = useLenis();
  const scrollProgress = useRef(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    const onScroll = () => {
      const max = (window.innerHeight || 800) * 1.2;
      scrollProgress.current = Math.min(1, Math.max(0, lenis.scroll / max));
    };
    onScroll();
    lenis.on("scroll", onScroll);
    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (reduceMotion) return;
    // Idle spin + scroll-driven additional rotation
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.y += scrollProgress.current * delta * 4;

    // Subtle breathing on Y position
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.7) * 0.08;
  });

  return (
    <Float
      speed={1.4}
      rotationIntensity={0.18}
      floatIntensity={0.5}
      floatingRange={[-0.05, 0.05]}
    >
      <group ref={group}>
        {/* Top plate — small black "GO FURTHER WITH" bar */}
        <Plate
          position={[-0.45, 1.05, 0.15]}
          scale={[2.2, 0.45, 0.18]}
          color="#0a0a0a"
          metalness={0.55}
          roughness={0.32}
        />

        {/* Main plate — big black "GO RIDE" slab */}
        <Plate
          position={[0, 0.1, 0]}
          scale={[3.4, 1.35, 0.22]}
          color="#0a0a0a"
          metalness={0.6}
          roughness={0.25}
        />

        {/* Yellow accent slab offset behind */}
        <Plate
          position={[0.55, -0.05, -0.28]}
          scale={[3.4, 1.35, 0.18]}
          color="#ffd60a"
          metalness={0.35}
          roughness={0.18}
          emissive="#ffd60a"
          emissiveIntensity={0.15}
        />

        {/* Bottom plate — small "PRIVATE HIRE RENTAL" bar */}
        <Plate
          position={[0.45, -1, 0.18]}
          scale={[2.4, 0.4, 0.16]}
          color="#faf9f5"
          metalness={0.2}
          roughness={0.5}
        />

        {/* Yellow outlined frame around bottom plate for that logo "outline" detail */}
        <mesh position={[0.45, -1, 0.06]} rotation={[0, 0, -0.18]}>
          <boxGeometry args={[2.55, 0.55, 0.04]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.4} roughness={0.4} />
        </mesh>

        {/* Floating decorative dots — yellow accents */}
        <FloatingAccent position={[1.9, 0.6, 0.4]} size={0.06} />
        <FloatingAccent position={[-1.7, -0.5, 0.5]} size={0.04} />
        <FloatingAccent position={[1.6, -0.9, 0.6]} size={0.05} />
        <FloatingAccent position={[-1.4, 1.2, 0.4]} size={0.05} />
      </group>
    </Float>
  );
}

function Plate({
  position,
  scale,
  color,
  metalness = 0.5,
  roughness = 0.3,
  emissive,
  emissiveIntensity = 0,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <mesh
      position={position}
      rotation={[0, 0, -0.18]}
      scale={scale}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
}

function FloatingAccent({
  position,
  size,
}: {
  position: [number, number, number];
  size: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 1.5 + position[0]) * 0.12;
    ref.current.rotation.y = t * 0.5;
  });
  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[size, 1]} />
      <meshStandardMaterial
        color="#ffd60a"
        emissive="#ffd60a"
        emissiveIntensity={0.6}
        metalness={0.8}
        roughness={0.15}
      />
    </mesh>
  );
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  // Soft procedural noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    vec2 uv = vUv;
    vec2 center = uv - 0.5;

    float dist = length(center);
    float angle = atan(center.y, center.x);

    // Soft warm radial
    float warm = smoothstep(0.6, 0.0, dist);
    vec3 warmColor = vec3(1.0, 0.84, 0.04) * warm * 0.35;

    // Soft cool fill
    vec3 base = mix(vec3(0.98, 0.97, 0.96), vec3(0.94, 0.93, 0.9), uv.y);

    // Drifting fog
    float n = noise(uv * 3.0 + uTime * 0.06);
    float n2 = noise(uv * 6.0 - uTime * 0.04);
    float fog = (n * 0.5 + n2 * 0.5) * 0.18;

    vec3 col = base + warmColor + fog;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export function WebGLBackground() {
  const ref = useRef<THREE.ShaderMaterial>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -6]} scale={[24, 14, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={ref}
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={{
          uTime: { value: 0 },
          uResolution: { value: new THREE.Vector2(1, 1) },
        }}
      />
    </mesh>
  );
}

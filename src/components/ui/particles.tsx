"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ParticleConfig {
  id: number;
  left: number;
  bottom: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  opacity: number;
}

function generateParticles(count: number): ParticleConfig[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    bottom: Math.random() * 100,
    size: 1.5 + Math.random() * 3,
    duration: 10 + Math.random() * 16,
    delay: Math.random() * -20,
    driftX: -20 + Math.random() * 40,
    driftY: -(70 + Math.random() * 110),
    opacity: 0.25 + Math.random() * 0.55,
  }));
}

/**
 * Ambient drifting particles for dark sections (hero, stat band, footer).
 * Particle positions are randomized client-side only, after mount, so the
 * server-rendered HTML never disagrees with the client (no hydration
 * mismatch warnings from Math.random() in a server-rendered component).
 */
export function Particles({
  count = 36,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const [particles, setParticles] = useState<ParticleConfig[] | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setParticles(generateParticles(count));
  }, [count]);

  if (!particles) return null;

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={
            {
              left: `${p.left}%`,
              bottom: `${p.bottom}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--p-drift-x": `${p.driftX}px`,
              "--p-drift-y": `${p.driftY}px`,
              "--p-opacity": p.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

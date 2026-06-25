"use client";

import { cn } from "@/lib/utils";

interface Building {
  x: number;
  width: number;
  height: number;
  delay: number;
  windows: number;
}

const BUILDINGS: Building[] = [
  { x: 0, width: 34, height: 110, delay: 0.0, windows: 4 },
  { x: 38, width: 46, height: 170, delay: 0.08, windows: 6 },
  { x: 88, width: 30, height: 90, delay: 0.16, windows: 3 },
  { x: 122, width: 52, height: 210, delay: 0.05, windows: 7 },
  { x: 178, width: 34, height: 130, delay: 0.22, windows: 4 },
  { x: 216, width: 44, height: 160, delay: 0.12, windows: 5 },
  { x: 264, width: 28, height: 95, delay: 0.28, windows: 3 },
  { x: 296, width: 50, height: 190, delay: 0.18, windows: 6 },
  { x: 350, width: 32, height: 120, delay: 0.32, windows: 4 },
  { x: 386, width: 40, height: 150, delay: 0.1, windows: 5 },
];

const VIEWBOX_WIDTH = 426;
const MAX_HEIGHT = 220;

export function SkylineSignature({
  className,
  animated = true,
  glow = true,
}: {
  className?: string;
  animated?: boolean;
  glow?: boolean;
}) {
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${MAX_HEIGHT}`}
      className={cn("w-full overflow-visible", className)}
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="Stylised Hyderabad skyline silhouette"
    >
      <defs>
        <linearGradient id="skyline-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {BUILDINGS.map((b, i) => {
        const y = MAX_HEIGHT - b.height;
        const windowRows = Math.max(2, Math.round(b.height / 28));
        return (
          <g
            key={i}
            className={animated ? "origin-bottom" : undefined}
            style={
              animated
                ? {
                    transformBox: "fill-box",
                    transformOrigin: "bottom",
                    animation: `rise-up 0.9s cubic-bezier(0.16,1,0.3,1) both`,
                    animationDelay: `${b.delay}s`,
                  }
                : undefined
            }
          >
            <rect
              x={b.x}
              y={y}
              width={b.width}
              height={b.height}
              rx={2}
              fill="url(#skyline-fill)"
              className="text-steel-300"
            />
            {Array.from({ length: windowRows }).map((_, row) =>
              Array.from({ length: b.windows }).map((_, col) => {
                const wWidth = (b.width - 10) / b.windows - 2;
                const wx = b.x + 5 + col * ((b.width - 10) / b.windows);
                const wy = y + 10 + row * 22;
                if (wy > MAX_HEIGHT - 8) return null;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={wx}
                    y={wy}
                    width={Math.max(wWidth, 2)}
                    height={8}
                    rx={1}
                    className={cn(
                      "fill-gold-200/90",
                      glow && (row + col) % 3 === 0 && "animate-pulse-glow"
                    )}
                  />
                );
              })
            )}
          </g>
        );
      })}
      <rect x={0} y={MAX_HEIGHT - 2} width={VIEWBOX_WIDTH} height={2} className="fill-gold-400/60" />
    </svg>
  );
}

export function SkylineDivider({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none w-full text-steel-400/25", className)}>
      <SkylineSignature animated={false} glow={false} className="h-10 opacity-70" />
    </div>
  );
}

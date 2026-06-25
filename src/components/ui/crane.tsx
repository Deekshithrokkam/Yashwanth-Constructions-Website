"use client";

import { cn } from "@/lib/utils";

/**
 * A static tower-crane silhouette: a fixed lattice mast, with a jib, cab,
 * and counterweight on top that slowly swivel (ambient, continuous,
 * CSS-only) — matching how a real tower crane works, where only the head
 * rotates, not the tower itself. It does NOT carry the headline directly —
 * the headline is real HTML (for SEO/accessibility/wrapping) that hangs
 * from its own small hook graphic and animates down in hero.tsx, visually
 * continuing from roughly where this cable stub ends.
 */
export function CraneSignature({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 480"
      className={cn("w-full overflow-visible", className)}
      preserveAspectRatio="xMidYMin meet"
      role="img"
      aria-label="Construction crane illustration"
    >
      <defs>
        <linearGradient id="crane-metal-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Mast — fixed, does NOT rotate. Only the jib/cab/counterweight
          atop it swivel, matching how a real tower crane works. */}
      <g className="text-steel-400/65" stroke="url(#crane-metal-2)" strokeWidth="2.5" strokeLinecap="round">
        <line x1="1068" y1="472" x2="1068" y2="93" />
        <line x1="1092" y1="472" x2="1092" y2="93" />
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 460 - i * 42;
          if (y < 110) return null;
          return (
            <g key={i}>
              <line x1="1068" y1={y} x2="1092" y2={y - 20} />
              <line x1="1092" y1={y} x2="1068" y2={y - 20} />
            </g>
          );
        })}
        <line x1="1056" y1="472" x2="1104" y2="472" strokeWidth="4" />
      </g>

      {/* Whole assembly swivels slowly around the mast pivot — ambient,
          continuous, independent of the headline's drop in hero.tsx. */}
      <g
        style={{
          transformOrigin: "1080px 90px",
          animation: "crane-swing 18s ease-in-out infinite alternate",
        }}
      >
        {/* Counterweight + counter-jib (right of mast) */}
        <g stroke="url(#crane-metal-2)" strokeWidth="3" strokeLinecap="round">
          <line x1="1080" y1="86" x2="1172" y2="92" />
          <line x1="1080" y1="64" x2="1140" y2="86" strokeWidth="1.6" opacity="0.7" />
        </g>
        <rect x="1158" y="86" width="32" height="22" rx="2" className="fill-navy-800" stroke="currentColor" strokeWidth="2.5" />

        {/* Cab */}
        <path d="M1058 90 L1102 90 L1095 66 L1065 66 Z" className="fill-navy-800" stroke="currentColor" strokeWidth="2.5" />
        <rect x="1068" y="74" width="18" height="10" rx="1.5" className="fill-gold-200/60" />
        <circle cx="1080" cy="62" r="3.2" className="fill-gold-400 animate-pulse-glow" />

        {/* Main jib (long arm, left across most of the width) */}
        <g stroke="url(#crane-metal-2)" strokeWidth="3.2" strokeLinecap="round">
          <line x1="1080" y1="84" x2="80" y2="58" />
          <line x1="1080" y1="64" x2="980" y2="78" strokeWidth="1.6" opacity="0.7" />
          <line x1="1080" y1="64" x2="760" y2="70" strokeWidth="1.4" opacity="0.55" />
          <line x1="1080" y1="64" x2="540" y2="64" strokeWidth="1.4" opacity="0.55" />
          <line x1="1080" y1="64" x2="320" y2="60" strokeWidth="1.4" opacity="0.55" />
        </g>
        {/* Truss webbing under the jib */}
        <g stroke="currentColor" strokeWidth="1.3" opacity="0.45" strokeLinecap="round">
          <line x1="940" y1="82" x2="965" y2="65" />
          <line x1="780" y1="78" x2="805" y2="62" />
          <line x1="620" y1="74" x2="645" y2="60" />
          <line x1="460" y1="70" x2="485" y2="58" />
          <line x1="300" y1="66" x2="325" y2="56" />
          <line x1="160" y1="62" x2="180" y2="55" />
        </g>

        {/* Trolley, parked near the very end of the jib — close to where
            the headline starts in the content column below */}
        <rect x="64" y="55" width="16" height="9" rx="1.5" className="fill-gold-300" />
        {/* Short static cable stub — the HTML hook+headline rig in
            hero.tsx visually continues from here */}
        <line x1="72" y1="64" x2="72" y2="108" className="text-steel-200/70" stroke="currentColor" strokeWidth="2" />
      </g>
    </svg>
  );
}

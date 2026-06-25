"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, HardHat } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { BlueprintGrid } from "@/components/ui/blueprint-grid";
import { SkylineSignature } from "@/components/ui/skyline";
import { CraneSignature } from "@/components/ui/crane";
import { MarqueeStrip } from "@/components/ui/marquee-strip";
import { Particles } from "@/components/ui/particles";
import { stats } from "@/lib/data";

const headlineLines = ["Building Excellence.", "Creating Landmarks."];

const marqueeItems = [
  "Residential",
  "Commercial",
  "Industrial",
  "Renovation",
  "Interiors",
  "Project Management",
  "Structural Engineering",
  "Turnkey Solutions",
];

// The headline-drop CSS animation (see globals.css .animate-headline-drop)
// runs a fixed, self-contained 2.8s timeline with no inline styles at all.
// These constants only stage the framer-motion elements that come AFTER
// it lands — they don't control the drop itself.
const HEADLINE_LANDED_AT = 2.55;
const SUBHEAD_DELAY = HEADLINE_LANDED_AT + 0.15;
const BUTTONS_DELAY = HEADLINE_LANDED_AT + 0.3;
const STATS_DELAY = HEADLINE_LANDED_AT + 0.45;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const skylineRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Subtle mouse-parallax tilt — desktop only, disabled for reduced motion.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const skylineX = useTransform(springX, [-1, 1], [-10, 10]);
  const blobAX = useTransform(springX, [-1, 1], [16, -16]);
  const blobAY = useTransform(springY, [-1, 1], [10, -10]);
  const blobBX = useTransform(springX, [-1, 1], [-12, 12]);
  const blobBY = useTransform(springY, [-1, 1], [-8, 8]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(skylineRef.current, {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(gridRef.current, {
        yPercent: -10,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="top"
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        className="min-h-hero relative flex items-center overflow-hidden bg-navy-950 pt-20 text-white"
      >
        {/* Layer 0 — decorative background, all behind the content scrim */}
        <div ref={gridRef} className="absolute inset-0 z-0">
          <BlueprintGrid className="text-steel-400/20" />
        </div>

        <Particles count={42} className="z-0" />

        <motion.div
          style={{ x: blobAX, y: blobAY }}
          className="absolute -right-32 top-16 z-0 h-72 w-72 animate-float rounded-full bg-gold-400/10 blur-3xl"
        />
        <motion.div
          style={{ x: blobBX, y: blobBY }}
          className="absolute -left-24 top-1/3 z-0 h-64 w-64 animate-float rounded-full bg-steel-500/15 blur-3xl"
        />

        <motion.div
          ref={skylineRef}
          style={{ x: skylineX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 text-steel-500/45"
        >
          <SkylineSignature className="h-[16vh] opacity-80 sm:h-[20vh] lg:h-[24vh]" />
        </motion.div>

        {/* Layer 1 — scrim that guarantees the content zone reads as solid
            dark, regardless of what's drifting/rising behind it */}
        <div className="absolute inset-x-0 bottom-0 z-[1] h-[68%] bg-gradient-to-t from-navy-950 via-navy-950/92 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-[1] h-1/2 bg-gradient-to-b from-steel-700/25 via-transparent to-transparent" />
        <div className="grain-overlay pointer-events-none absolute inset-0 z-[1] opacity-60" />

        {/* Layer 2 — the crane itself, ABOVE the scrim so it stays vivid and
            clearly visible as it lowers the sign, but still behind the text */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[48vh] text-steel-300/90 sm:h-[52vh] lg:h-[58vh]">
          <CraneSignature className="h-full" />
        </div>

        {/* Layer 3 — content, always on top and always on a clean backdrop */}
        <div className="container relative z-10 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold-300 backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-300" />
            </span>
            Hyderabad &middot; Rangareddy &middot; Telangana
          </motion.div>

          <div className="relative max-w-4xl">
            {/* Impact flash, lights up as the headline settles into place.
                Fully static CSS class — see globals.css. */}
            <div className="animate-impact-flash pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-full bg-gold-400/20 blur-2xl" />

            {/* The hook + headline travel together as one rigid unit — the
                headline starts visibly hanging from the hook near the
                crane, fully visible from frame one, then drops slowly into
                place. Fully static CSS class, no inline styles, no
                JS-computed values — see .animate-headline-drop in
                globals.css for the whole timeline. */}
            <div className="animate-headline-drop">
              {/* Hook graphic — sits flush against the headline, like the
                  text is physically hanging from it. Sways gently once
                  landed (separate, always-on CSS animation on this child,
                  independent of the parent's one-shot drop transform). */}
              <div
                className="-mb-1 h-14 w-8 text-gold-300"
                style={{ transformOrigin: "top center", animation: "crane-hook-swing 5s ease-in-out infinite alternate" }}
              >
                <svg viewBox="0 0 32 80" className="h-full w-full overflow-visible" aria-hidden="true">
                  <line x1="16" y1="0" x2="16" y2="50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  <path
                    d="M16 50 Q16 70 32 70 Q46 70 42 56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                <span className="block">{headlineLines[0]}</span>
                <span className="text-shimmer block bg-gradient-to-r from-gold-300 via-gold-100 to-gold-300 bg-clip-text text-transparent">
                  {headlineLines[1]}
                </span>
              </h1>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: SUBHEAD_DELAY }}
            className="mt-6 max-w-xl text-lg text-steel-100/85 sm:text-xl"
          >
            Trusted construction solutions delivering quality, innovation, and precision across every project.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: BUTTONS_DELAY }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" asChild>
              <Link href="#contact">
                Get Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white/25 text-white hover:bg-white/10">
              <Link href="#process">
                <HardHat className="h-4 w-4" />
                See Our Process
              </Link>
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: STATS_DELAY }}
            className="relative z-10 mt-16 grid grid-cols-2 gap-6 rounded-2xl border border-white/10 bg-navy-950/60 p-6 backdrop-blur-sm sm:grid-cols-4 sm:gap-10 sm:rounded-none sm:border-x-0 sm:border-b-0 sm:bg-transparent sm:p-0 sm:pt-10 sm:backdrop-blur-none"
          >
            {stats.map((stat) => (
              <div key={stat.id}>
                <dt className="text-xs uppercase tracking-wider text-steel-300">{stat.label}</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <Link
          href="#about"
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-steel-200/70 transition-colors hover:text-gold-300"
          aria-label="Scroll to About section"
        >
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full border border-gold-300/40" />
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              <ChevronDown className="h-6 w-6" />
            </motion.span>
          </span>
        </Link>
      </section>

      <MarqueeStrip items={marqueeItems} />
    </>
  );
}

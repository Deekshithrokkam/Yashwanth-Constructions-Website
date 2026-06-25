"use client";

import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  HardHat,
  Smile,
  Timer,
  Trophy,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Spotlight } from "@/components/ui/spotlight";
import { Particles } from "@/components/ui/particles";

const pillars = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Licensed structural engineers, site supervisors, and project managers, not subcontracted labour brokers.",
  },
  {
    icon: Timer,
    title: "Timely Delivery",
    description: "Schedules are built backwards from your handover date and tracked weekly against actual site progress.",
  },
  {
    icon: Trophy,
    title: "Quality Materials",
    description: "Cement, steel, and finishing materials are sourced from approved vendors with batch-level documentation.",
  },
  {
    icon: HardHat,
    title: "Safety Standards",
    description: "Mandatory PPE, daily safety briefings, and weekly site audits across every active project.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    description: "Itemised quotations with no hidden line items. Change orders are approved by you before work starts.",
  },
  {
    icon: Smile,
    title: "Customer Satisfaction",
    description: "A dedicated point of contact through the full project, with weekly updates instead of waiting for you to ask.",
  },
];

const indicators = [
  { value: 96, suffix: "%", label: "On-time handover rate" },
  { value: 5, suffix: "-yr", label: "Structural warranty" },
  { value: 0, suffix: "", label: "Major safety incidents (2025)" },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Why Choose Us</Badge>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            What you&apos;re actually buying when you hire a contractor
          </h2>
          <p className="mt-4 text-muted-foreground">
            Not every construction company tracks the same things. Here&apos;s what we hold ourselves to on
            every site, every time.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Spotlight className="h-full rounded-2xl border border-foreground/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-lg hover:shadow-gold-400/5">
                <pillar.icon className="h-7 w-7 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 font-display text-base font-semibold">{pillar.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
              </Spotlight>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative mt-16 grid gap-8 overflow-hidden rounded-3xl border border-foreground/10 bg-navy-950 p-10 text-white sm:grid-cols-3"
        >
          <Particles count={18} />
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 animate-float rounded-full bg-gold-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 animate-float rounded-full bg-steel-500/15 blur-3xl" />
          {indicators.map((ind) => (
            <div key={ind.label} className="relative text-center">
              <p className="font-display text-4xl font-bold text-gold-300">
                <AnimatedCounter value={ind.value} suffix={ind.suffix} />
              </p>
              <p className="mt-2 text-sm text-steel-200">{ind.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

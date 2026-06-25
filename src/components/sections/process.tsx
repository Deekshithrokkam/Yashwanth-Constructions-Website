"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  HardHat,
  KeyRound,
  MessageCircle,
  PencilRuler,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { processSteps } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  MessageCircle,
  ClipboardList,
  PencilRuler,
  HardHat,
  ShieldCheck,
  KeyRound,
};

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Our Process</Badge>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Six stages. One accountable team throughout.
          </h2>
          <p className="mt-4 text-muted-foreground">
            The same sequence runs on every project, scaled to size — so you always know what stage
            you&apos;re in and what comes next.
          </p>
        </div>

        <div className="relative mt-16">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute left-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-gradient-to-r from-gold-400 via-steel-400 to-gold-400/30 lg:block"
          />

          <div className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-4">
            {processSteps.map((step, i) => {
              const Icon = icons[step.icon];
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="group relative flex flex-col items-start text-left lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-gold-400 bg-background text-gold-500 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-gold-400/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-3 font-mono text-xs font-semibold tracking-widest text-muted-foreground">
                    {step.number}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground lg:max-w-[200px]">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

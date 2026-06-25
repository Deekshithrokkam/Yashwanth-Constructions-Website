"use client";

import { motion } from "framer-motion";
import {
  Building2,
  ClipboardList,
  Factory,
  Hammer,
  Home,
  KeyRound,
  Ruler,
  Sofa,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/ui/spotlight";
import { services } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Home,
  Building2,
  Factory,
  Hammer,
  Sofa,
  ClipboardList,
  Ruler,
  KeyRound,
};

export function Services() {
  return (
    <section id="services" className="relative bg-foreground/[0.02] py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>What We Build</Badge>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            One contractor, every trade your project needs
          </h2>
          <p className="mt-4 text-muted-foreground">
            From the first soil test to the last coat of paint, our in-house teams cover the full scope —
            no juggling separate contractors for structure, interiors, and approvals.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              >
                <Spotlight className="flex h-full flex-col rounded-2xl border border-foreground/10 bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/40 hover:shadow-xl hover:shadow-gold-400/5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-steel-500 to-navy-700 text-white shadow-lg shadow-steel-500/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-foreground/10 pt-4">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-gold-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-steel-400 transition-transform duration-300 group-hover:scale-x-100" />
                </Spotlight>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

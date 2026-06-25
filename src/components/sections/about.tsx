"use client";

import { motion } from "framer-motion";
import { CalendarCheck2, Compass, Hammer, ShieldCheck, Target, Telescope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/ui/spotlight";
import { coreValues, timeline } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

const valueIcons = { ShieldCheck, Compass, Hammer, CalendarCheck2 } as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <Badge>About Us</Badge>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Sixteen years of building Hyderabad, one honest handover at a time.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Yashwanth Constructions started in {siteConfig.founded} with a four-person team and a single
                residential contract in Rangareddy. We have since delivered homes, offices, warehouses, and
                renovations across Hyderabad — but the way we run a site hasn&apos;t changed: a documented
                plan, a single accountable team, and a calendar we treat as a promise.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="mt-10 grid gap-6 sm:grid-cols-2"
            >
              <Spotlight className="rounded-2xl border border-foreground/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40">
                <Target className="h-6 w-6 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 font-display text-lg font-semibold">Our Mission</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  To deliver every project on the date we promised, at the price we quoted, without
                  compromising on structural quality.
                </p>
              </Spotlight>
              <Spotlight className="rounded-2xl border border-foreground/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40">
                <Telescope className="h-6 w-6 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 font-display text-lg font-semibold">Our Vision</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  To be the construction partner Hyderabad trusts first — known as much for transparency as
                  for the buildings we leave behind.
                </p>
              </Spotlight>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
              className="mt-10 grid gap-5 sm:grid-cols-2"
            >
              {coreValues.map((value) => {
                const Icon = valueIcons[value.icon as keyof typeof valueIcons];
                return (
                  <motion.div
                    key={value.title}
                    variants={fadeUp}
                    className="group flex gap-3"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-steel-500/10 text-steel-300 transition-transform duration-300 group-hover:scale-110 group-hover:bg-steel-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-semibold">{value.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div className="relative">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Our Journey
            </h3>
            <div className="relative mt-6 space-y-0">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "top" }}
                className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold-400 via-steel-400/60 to-transparent"
              />
              {timeline.map((entry, i) => (
                <motion.div
                  key={entry.year}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="relative flex gap-6 pb-10 last:pb-0"
                >
                  <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 border-gold-400 bg-background">
                    <span className="h-2.5 w-2.5 rounded-full bg-gold-400" />
                  </div>
                  <div className="-mt-1">
                    <span className="font-mono text-sm font-semibold text-gold-300">
                      {entry.year}
                    </span>
                    <h4 className="mt-1 font-display text-base font-semibold">{entry.title}</h4>
                    <p className="mt-1.5 text-sm text-muted-foreground">{entry.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

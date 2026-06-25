"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Loader2, Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

const projectTypes = [
  "Residential Construction",
  "Commercial Construction",
  "Industrial Project",
  "Renovation & Remodeling",
  "Interior Works",
  "Other",
];

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: projectTypes[0],
    message: "",
  });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", phone: "", projectType: projectTypes[0], message: "" });
    } catch {
      setErrorMsg("Couldn't send your message. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const mapQuery = encodeURIComponent(siteConfig.address.full);

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Get In Touch</Badge>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s talk about your project
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us a little about what you&apos;re planning and we&apos;ll get back to you with next
            steps — usually within one business day.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-2"
          >
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-start gap-4 rounded-2xl border border-foreground/10 bg-card p-5 transition-colors hover:border-gold-400/40"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-500">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Call us</p>
                <p className="mt-0.5 font-display text-base font-semibold">{siteConfig.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-start gap-4 rounded-2xl border border-foreground/10 bg-card p-5 transition-colors hover:border-gold-400/40"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-steel-500/15 text-steel-300">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Email us</p>
                <p className="mt-0.5 font-display text-base font-semibold">{siteConfig.email}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-foreground/10 bg-card p-5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-steel-500/15 text-steel-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Office address</p>
                <p className="mt-0.5 text-sm font-medium leading-relaxed">{siteConfig.address.full}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-foreground/10 bg-card p-5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-500">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Office hours</p>
                <p className="mt-0.5 text-sm font-medium">{siteConfig.hours}</p>
              </div>
            </div>

            <Button variant="whatsapp" className="w-full" asChild>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  `Hi ${siteConfig.shortName}, I'd like to enquire about a construction project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>
            </Button>

            <div className="overflow-hidden rounded-2xl border border-foreground/10">
              <iframe
                title={`${siteConfig.name} location map`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                width="100%"
                height="240"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block grayscale-[60%] invert-[92%] hue-rotate-180"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-foreground/10 bg-card p-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-gold-400" />
                <h3 className="mt-4 font-display text-xl font-semibold">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Thank you for reaching out. Our team will contact you within one business day. For anything
                  urgent, call us directly at {siteConfig.phone}.
                </p>
                <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-foreground/10 bg-card p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectType">Project type</Label>
                  <select
                    id="projectType"
                    value={form.projectType}
                    onChange={(e) => update("projectType", e.target.value)}
                    className="flex h-12 w-full rounded-xl border border-foreground/15 bg-background/60 px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 sm:text-sm"
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Tell us about your project</Label>
                  <Textarea
                    id="message"
                    required
                    minLength={10}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Plot size, location, timeline, and anything else that helps us plan a visit…"
                  />
                </div>

                {status === "error" && (
                  <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-sm text-destructive">{errorMsg}</p>
                )}

                <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

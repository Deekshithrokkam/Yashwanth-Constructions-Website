"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardList,
  HardHat,
  Loader2,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useCountUp } from "@/hooks/use-count-up";
import { siteConfig } from "@/lib/site-config";
import {
  calculateEstimate,
  formatInr,
  PROJECT_TYPES,
  QUALITY_OPTIONS,
  type ConstructionQuality,
  type EstimateResult,
  type ProjectType,
} from "@/lib/estimator";

const SESSION_KEY = "yc-estimator-shown";
const HERO_ANCHOR_ID = "top";
const REVEAL_DELAY_MS = 500;
const OPEN_EVENT = "yc:open-cost-estimator";

/** Lets any component (e.g. a navbar button) open the popup on demand,
 *  independent of the once-per-session automatic trigger. */
export function openCostEstimator() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_EVENT));
  }
}

const includedItems = [
  { icon: HardHat, label: "Material Cost Included" },
  { icon: Wrench, label: "Labour Cost Included" },
  { icon: ShieldCheck, label: "Site Supervision Included" },
  { icon: ClipboardList, label: "Project Management Included" },
];

interface EstimatorForm {
  fullName: string;
  phone: string;
  city: string;
  projectType: ProjectType;
  plotArea: string;
  floors: string;
  quality: ConstructionQuality;
}

const initialForm: EstimatorForm = {
  fullName: "",
  phone: "",
  city: "",
  projectType: PROJECT_TYPES[0],
  plotArea: "",
  floors: "",
  quality: QUALITY_OPTIONS[0],
};

export function CostEstimatorPopup() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"form" | "result">("form");
  const [form, setForm] = useState<EstimatorForm>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [estimate, setEstimate] = useState<EstimateResult | null>(null);
  const revealTimeout = useRef<number | null>(null);

  // Show once per session, only after the hero has been completely
  // scrolled past (0% visible) — not on initial load, and not again on
  // subsequent visits within the same browser session.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const heroEl = document.getElementById(HERO_ANCHOR_ID);
    if (!heroEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) return; // still in/approaching view
        sessionStorage.setItem(SESSION_KEY, "1");
        revealTimeout.current = window.setTimeout(() => setOpen(true), REVEAL_DELAY_MS);
        observer.disconnect();
      },
      { threshold: 0 }
    );

    observer.observe(heroEl);
    return () => {
      observer.disconnect();
      if (revealTimeout.current) window.clearTimeout(revealTimeout.current);
    };
  }, []);

  // Manual trigger (e.g. a "Cost Estimator" nav button) — always works,
  // regardless of whether the automatic once-per-session popup already
  // fired. Always opens fresh, on the form view.
  useEffect(() => {
    function handleManualOpen() {
      setView("form");
      setFormError("");
      setEstimate(null);
      setOpen(true);
    }
    window.addEventListener(OPEN_EVENT, handleManualOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleManualOpen);
  }, []);

  function update<K extends keyof EstimatorForm>(key: K, value: EstimatorForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleClose() {
    setOpen(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const area = Number(form.plotArea);
    const floors = Number(form.floors);

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      setFormError("Please enter a valid phone number.");
      return;
    }
    if (!form.city.trim()) {
      setFormError("Please enter your city.");
      return;
    }
    if (!area || area <= 0) {
      setFormError("Please enter a valid plot area.");
      return;
    }
    if (!floors || floors <= 0) {
      setFormError("Please enter a valid number of floors.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    const result = calculateEstimate(area, floors, form.quality);

    try {
      await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plotArea: area, floors }),
      });
    } catch {
      // Non-blocking — the visitor still gets their estimate even if
      // logging the lead server-side failed (e.g. flaky connection).
    } finally {
      setEstimate(result);
      setView("result");
      setSubmitting(false);
    }
  }

  function goToContact() {
    setOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  const waMessage = estimate
    ? `Hi ${siteConfig.shortName}, I just used your cost estimator. My estimated cost is ${formatInr(
        estimate.total
      )} for a ${form.quality} ${form.projectType} project (${form.plotArea} sq.ft, ${form.floors} floor${
        Number(form.floors) > 1 ? "s" : ""
      }). I'd like to discuss next steps.`
    : `Hi ${siteConfig.shortName}, I'd like to enquire about a construction project.`;
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  const countedValue = useCountUp(estimate?.total ?? 0, view === "result" && estimate !== null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="estimator-title"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="chat-scroll relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-foreground/10 bg-card p-6 shadow-2xl sm:p-8"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-3 top-3 sm:right-4 sm:top-4"
            >
              <X className="h-4 w-4" />
            </Button>

            {view === "form" ? (
              <>
                <Badge>Free Instant Estimate</Badge>
                <h2
                  id="estimator-title"
                  className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight sm:text-[1.75rem]"
                >
                  Get Your Instant Construction Cost Estimate
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Planning your dream project? Get a quick cost estimate in less than 30 seconds.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="est-name">Full Name</Label>
                      <Input
                        id="est-name"
                        required
                        value={form.fullName}
                        onChange={(e) => update("fullName", e.target.value)}
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="est-phone">Phone Number</Label>
                      <Input
                        id="est-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 00000 00000"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="est-city">City</Label>
                      <Input
                        id="est-city"
                        required
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                        placeholder="e.g. Hyderabad"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="est-projectType">Project Type</Label>
                      <select
                        id="est-projectType"
                        value={form.projectType}
                        onChange={(e) => update("projectType", e.target.value as ProjectType)}
                        className="flex h-12 w-full rounded-xl border border-foreground/15 bg-background/60 px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 sm:text-sm"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="est-area">Plot Area (sq ft)</Label>
                      <Input
                        id="est-area"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        required
                        value={form.plotArea}
                        onChange={(e) => update("plotArea", e.target.value)}
                        placeholder="e.g. 1200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="est-floors">Number of Floors</Label>
                      <Input
                        id="est-floors"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        required
                        value={form.floors}
                        onChange={(e) => update("floors", e.target.value)}
                        placeholder="e.g. 2"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="est-quality">Construction Quality</Label>
                    <select
                      id="est-quality"
                      value={form.quality}
                      onChange={(e) => update("quality", e.target.value as ConstructionQuality)}
                      className="flex h-12 w-full rounded-xl border border-foreground/15 bg-background/60 px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 sm:text-sm"
                    >
                      {QUALITY_OPTIONS.map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  {formError && (
                    <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                      {formError}
                    </p>
                  )}

                  <Button type="submit" size="lg" disabled={submitting} className="w-full">
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Calculating…
                      </>
                    ) : (
                      <>
                        Calculate My Estimate <Calculator className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    No spam. We'll only use this to prepare your estimate.
                  </p>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Badge>Your Estimate Is Ready</Badge>
                <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight sm:text-[1.75rem]">
                  Here's your instant estimate, {form.fullName.split(" ")[0]}
                </h2>

                <div className="mt-6 rounded-2xl border border-gold-400/30 bg-gold-400/5 p-6 text-center">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Estimated Project Cost
                  </p>
                  <p className="mt-2 font-display text-4xl font-bold text-gold-400 sm:text-5xl">
                    {formatInr(countedValue)}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {form.plotArea} sq.ft &times; {form.floors} floor{Number(form.floors) > 1 ? "s" : ""} &times;{" "}
                    &#8377;{estimate?.rate.toLocaleString("en-IN")}/sq.ft &middot; {form.quality} quality
                  </p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {includedItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-foreground/10 bg-background/40 px-4 py-3"
                    >
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-gold-400" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3">
                  <Button size="lg" className="w-full" onClick={goToContact}>
                    Book Free Site Visit <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button variant="whatsapp" size="lg" className="w-full" asChild>
                    <a href={waLink} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="w-full" onClick={goToContact}>
                    Request Detailed Quotation
                  </Button>
                </div>

                <p className="mt-5 text-center text-xs text-muted-foreground">
                  This is an indicative estimate. Final cost depends on site conditions, design, and
                  approvals — confirmed after a free site visit.
                </p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

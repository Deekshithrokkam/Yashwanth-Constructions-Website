import type {
  CoreValue,
  FaqItem,
  ProcessStep,
  Service,
  Stat,
  Testimonial,
  TimelineEntry,
} from "@/types";

export const stats: Stat[] = [
  { id: "projects", label: "Projects Completed", value: 184, suffix: "+" },
  { id: "years", label: "Years of Experience", value: 16, suffix: "+" },
  { id: "clients", label: "Happy Clients", value: 312, suffix: "+" },
  { id: "ongoing", label: "Ongoing Projects", value: 14, suffix: "" },
];

export const coreValues: CoreValue[] = [
  {
    title: "Integrity on every site",
    description:
      "What we quote is what we bill. Every contract, change order, and material spec is documented and shared before work begins.",
    icon: "ShieldCheck",
  },
  {
    title: "Engineering-first thinking",
    description:
      "Structural soundness is decided before aesthetics. Every drawing passes through our in-house engineering review before it reaches a site.",
    icon: "Compass",
  },
  {
    title: "Craft over shortcuts",
    description:
      "We grade our own masonry and finishing work against our own checklist, not just the minimum the building code requires.",
    icon: "Hammer",
  },
  {
    title: "Respect for the calendar",
    description:
      "A delayed handover is a cost to your life or your business. We plan backwards from your move-in date, not forwards from our convenience.",
    icon: "CalendarCheck2",
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: "2009",
    title: "Laying the first foundation",
    description:
      "Yashwanth Constructions opens its first site office in Hyderabad with a four-person team and a single residential contract in Rangareddy.",
  },
  {
    year: "2013",
    title: "Moving into commercial builds",
    description:
      "Our first commercial complex — a 40,000 sq.ft retail and office block — is delivered three weeks ahead of schedule, opening the door to larger contracts.",
  },
  {
    year: "2016",
    title: "In-house engineering desk",
    description:
      "We bring structural design and project management in-house, cutting handoff delays between architects, engineers, and site teams.",
  },
  {
    year: "2019",
    title: "100th project handover",
    description:
      "We cross our 100th completed project, spanning gated communities, warehouses, and turnkey interiors across Hyderabad and Rangareddy.",
  },
  {
    year: "2022",
    title: "Safety and quality certification",
    description:
      "Site safety protocols are formalised across every active project, with weekly third-party quality audits introduced on all builds above ₹1 crore.",
  },
  {
    year: "2026",
    title: "Building the next skyline",
    description:
      "Today, our teams manage residential, commercial, and industrial projects in parallel, backed by a dedicated design and project management desk.",
  },
];

export const services: Service[] = [
  {
    id: "residential",
    title: "Residential Construction",
    description:
      "Independent homes, villas, and gated communities built around how your family actually lives, not a generic floor plan.",
    icon: "Home",
    points: ["Custom floor planning", "Vastu-aligned layouts on request", "End-to-end material sourcing"],
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description:
      "Office complexes, retail spaces, and mixed-use developments engineered for footfall, compliance, and long-term operating cost.",
    icon: "Building2",
    points: ["Fire and occupancy compliance", "Tenant-ready fit-outs", "Fast-tracked scheduling"],
  },
  {
    id: "industrial",
    title: "Industrial Projects",
    description:
      "Warehouses, factory sheds, and logistics facilities designed for load, layout efficiency, and round-the-clock operations.",
    icon: "Factory",
    points: ["Heavy-load structural design", "Logistics-friendly layouts", "Utility and power planning"],
  },
  {
    id: "renovation",
    title: "Renovation & Remodeling",
    description:
      "Structural upgrades, extensions, and full renovations carried out with minimal disruption to occupied properties.",
    icon: "Hammer",
    points: ["Live-site renovation planning", "Structural retrofitting", "Dust and noise containment"],
  },
  {
    id: "interiors",
    title: "Interior Works",
    description:
      "Full interior fit-outs — false ceilings, modular kitchens, flooring, and finishing — handled by the same team that built the shell.",
    icon: "Sofa",
    points: ["Modular kitchens & wardrobes", "False ceiling & lighting design", "Premium flooring options"],
  },
  {
    id: "project-management",
    title: "Project Management",
    description:
      "A single point of contact who tracks budget, vendors, and timelines across every trade on your site, so you don't have to.",
    icon: "ClipboardList",
    points: ["Weekly progress reporting", "Vendor and subcontractor control", "Budget variance tracking"],
  },
  {
    id: "structural",
    title: "Structural Engineering",
    description:
      "Independent structural design and review for new builds, additions, and renovations, backed by licensed structural engineers.",
    icon: "Ruler",
    points: ["Seismic & load analysis", "Foundation design", "Third-party design review"],
  },
  {
    id: "turnkey",
    title: "Turnkey Construction Solutions",
    description:
      "From the first sketch to the final handover keys — design, approvals, construction, and interiors under one contract.",
    icon: "KeyRound",
    points: ["Single-contract accountability", "Approvals & licensing support", "Move-in ready handover"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "consultation",
    number: "01",
    title: "Consultation",
    description:
      "We visit your site or plot, understand your budget and brief, and give you an honest read on what's possible before any drawing is made.",
    icon: "MessageCircle",
  },
  {
    id: "planning",
    number: "02",
    title: "Planning",
    description:
      "Soil testing, surveys, budgeting, and approvals planning happen together, so the design that follows is grounded in what the site can actually support.",
    icon: "ClipboardList",
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    description:
      "Architectural and structural drawings are developed in parallel and cross-checked against each other, then walked through with you floor by floor.",
    icon: "PencilRuler",
  },
  {
    id: "construction",
    number: "04",
    title: "Construction",
    description:
      "A dedicated site engineer and project manager run daily progress against the schedule, with weekly photo and budget reports sent to you directly.",
    icon: "HardHat",
  },
  {
    id: "quality-check",
    number: "05",
    title: "Quality Check",
    description:
      "Every milestone — foundation, structure, finishing — is inspected against our internal checklist before the next trade is allowed to begin.",
    icon: "ShieldCheck",
  },
  {
    id: "handover",
    number: "06",
    title: "Handover",
    description:
      "You receive a documented handover: completion certificate, warranty terms, as-built drawings, and a walkthrough of every system in the building.",
    icon: "KeyRound",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ravi Kiran Reddy",
    role: "Homeowner",
    project: "Shravani Residency",
    rating: 5,
    quote:
      "They sent us a real weekly photo report, not just a phone call. Our 12-unit project finished eleven days early and the budget never moved without us signing off first.",
  },
  {
    id: "t2",
    name: "Anitha Rao",
    role: "Director, Anandi Business Park",
    project: "Anandi Business Park",
    rating: 5,
    quote:
      "We needed fire and occupancy clearance on a fixed date for our first tenant. Yashwanth's team tracked every approval like it was the only thing on their plate.",
  },
  {
    id: "t3",
    name: "Mohammed Imran",
    role: "Operations Head, logistics client",
    project: "Rangareddy Logistics Hub",
    rating: 5,
    quote:
      "The clear height and floor loading were exactly what our racking vendor specified, down to the centimetre. No rework, no surprises during commissioning.",
  },
  {
    id: "t4",
    name: "Priya & Suresh Naidu",
    role: "Homeowners",
    project: "Lakeview Villa Renovation",
    rating: 5,
    quote:
      "We stayed in the house through the whole renovation. The dust control and the room-by-room sequencing meant our daily life barely changed.",
  },
  {
    id: "t5",
    name: "Krishna Murthy",
    role: "Investor",
    project: "Kalyan Heights",
    rating: 4,
    quote:
      "Solid build quality and honest billing. The only thing I'd flag is that one approval took longer than the original estimate, but they kept us informed throughout.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What does Yashwanth Constructions build?",
    answer:
      "We build residential homes and gated communities, commercial offices and retail, industrial warehouses, and full renovations, with structural engineering and interiors handled in-house.",
  },
  {
    question: "How is the cost of a project estimated?",
    answer:
      "Costs depend on plot size, structure type, finish level, and current material rates. We give a detailed, itemised estimate after the first site visit — there's no flat per-square-foot number that fits every project.",
  },
  {
    question: "How long does a typical residential project take?",
    answer:
      "An independent home typically takes 8–12 months from foundation to handover; gated communities and larger builds run 14–24 months depending on scale and approvals.",
  },
  {
    question: "Do you handle approvals and licensing?",
    answer:
      "Yes. Under our turnkey contracts we coordinate municipal approvals, occupancy certificates, and other statutory clearances alongside construction.",
  },
  {
    question: "Where is your office located?",
    answer:
      "Our office is at 12-1-79/501, Anandi Enclave, Bandlaguda Road, Shravani Sri, Hyderabad, Rangareddy, Telangana, 500068.",
  },
  {
    question: "How do I book a consultation?",
    answer:
      "Call +91 79974 81651, message us on WhatsApp, or use the contact form on this page and our team will schedule a site visit.",
  },
];

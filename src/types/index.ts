export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  project: string;
  rating: number;
  quote: string;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

# Yashwanth Constructions — Website

A premium, animated Next.js 15 website for **Yashwanth Constructions**, with a Gemini-powered AI Construction Assistant.

## Tech stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn-style UI primitives (hand-rolled, no CLI dependency)
- Framer Motion for component/page animation
- GSAP + ScrollTrigger for hero parallax
- Google Gemini API for the AI Construction Assistant (server-side route, key never exposed to the browser)
- Dark, single-theme design throughout

## 1. Install dependencies

```bash
npm install
```

## 2. Set up environment variables

Copy the example file and fill in real values:

```bash
cp .env.example .env.local
```

`.env.local` is already in `.gitignore` — it will never be committed to git.

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey). **Server-side only** — read in `src/app/api/chat/route.ts`, never sent to the browser. |
| `GEMINI_MODEL` | Model name, defaults to `gemini-2.5-flash`. |
| `NEXT_PUBLIC_SITE_URL` | Your production domain, used for SEO/Open Graph/sitemap. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format, no `+`/spaces (e.g. `917997481651`). |

> **Deploying to Vercel:** add `GEMINI_API_KEY` (and the other variables
> above) directly in your Vercel project's **Settings → Environment
> Variables**, then redeploy. Vercel does not read `.env.local` from your
> zip/repo — it only uses what's entered in its dashboard. Get a key from
> [Google AI Studio](https://aistudio.google.com/app/apikey), and since this
> project's key was previously shared in plaintext chat, make sure you're
> pasting a freshly rotated key into Vercel, not the old one.

## 3. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 4. Build for production

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/                  Routes, layout, metadata, API routes
    api/chat/           Gemini chat endpoint (rate-limited, server-only key)
    api/contact/        Contact form endpoint (logs enquiries — wire up an email
                         provider like Resend or Nodemailer to deliver them)
  components/
    sections/           One file per homepage section (hero, about, services…)
    chatbot/            Floating AI assistant widget + chat UI
    layout/             Navbar, footer, scroll progress, loading screen
    ui/                 shadcn-style primitives (button, card, input…)
  lib/                  Site config, content data, utilities, system prompt
  types/                Shared TypeScript types
public/
  logo.png              Your uploaded logo
```

## Content & copy

All company facts, services, testimonials, FAQs and the AI assistant's
knowledge base live in `src/lib/data.ts` and `src/lib/site-config.ts`. Edit those
two files to update content across the whole site (including what the chatbot
knows) without touching components.

## Instant Cost Estimator popup

A lead-capture popup (`src/components/estimator/cost-estimator-popup.tsx`)
appears once per browser session, automatically, after a visitor scrolls
completely past the hero section (tracked with `sessionStorage` + an
`IntersectionObserver` on `#top`, so it never reappears mid-session and never
interrupts someone still reading the hero).

- Rates and the cost formula live in `src/lib/estimator.ts` — edit
  `QUALITY_RATES` there to change the ₹/sq.ft pricing.
- Submissions post to `src/app/api/estimate/route.ts`, which validates them
  and currently **logs each lead to the server console**. As with the
  contact form, wire this up to a spreadsheet, CRM, or database (and/or an
  email notification) before relying on it in production — the route has a
  comment marking exactly where to add that.

## Deploying

This is a standard Next.js app — it deploys directly to Vercel, Netlify, or any
Node.js host. Set the same environment variables from `.env.local` in your
hosting provider's dashboard (don't upload `.env.local` itself).

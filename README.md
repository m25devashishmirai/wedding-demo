# Maison Éterna — Luxury Wedding Portfolio & AI Enquiry Concierge

An editorial, motion-rich wedding photography, cinema, and planning consultation demo website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis**, featuring a fully working **AI Wedding Enquiry Assistant** and password-protected **Studio Admin Portal**.

> **Rebranding note:** Update the brand name, tagline, studio cities, contact email, WhatsApp number, and hero slides in a single file: [`src/lib/site.ts`](src/lib/site.ts).

---

## Tech Stack
- **Next.js 16 (App Router) + TypeScript** — SSR/SSG for SEO, dynamic metadata/Open Graph, sitemap, and secure server-side API routes.
- **Tailwind CSS v4 + CSS Design Tokens** — Warm ivory, blush, espresso, and champagne gold tokens defined in `src/app/globals.css`.
- **Framer Motion + Lenis** — Monogram preloader, Ken Burns hero, smooth scrolling, parallax layers, clip-path image mask reveals, custom desktop cursor (`View` / `Play` / `Read`), magnetic buttons, animated counters, and full `prefers-reduced-motion` support.
- **Zod + Local Atomic JSON Store** — Validated enquiry capture stored in `data/leads.json` (git-ignored; ready to swap for Postgres/Prisma in production).
- **Resend / SMTP Email Dispatch** — Sends both a studio notification and couple auto-confirmation, with automatic **logged preview fallback** in Demo Mode.
- **AI Wedding Concierge** — Streaming NDJSON endpoint supporting **Gemini (`GEMINI_API_KEY`)** or **OpenAI (`OPENAI_API_KEY`)**, grounded in `src/data/knowledge-base.json`, with multilingual detection (**EN / FR / ES / HI / AR + RTL**), prompt-injection guardrails, rate limiting, and a rich **Demo Mode** fallback.

---

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Production Build
```bash
npm run build
npm run start
```

---

## Environment Variables (`.env.local`)

| Variable | Purpose | Default / Fallback |
| --- | --- | --- |
| `GEMINI_API_KEY` | Enables live Gemini AI concierge (takes priority if set) | Demo Mode |
| `GEMINI_MODEL` | Gemini model ID | `gemini-2.5-flash` |
| `OPENAI_API_KEY` | Enables live OpenAI AI concierge | Demo Mode |
| `OPENAI_MODEL` | OpenAI model ID | `gpt-4o-mini` |
| `ADMIN_PASSWORD` | Password for `/admin` Studio Portal | `eterna-admin-2026` |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO, OG, and sitemap | `http://localhost:3000` |
| `NEXT_PUBLIC_STUDIO_EMAIL` | Public studio email address | `concierge@maisoneterna.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits-only WhatsApp number for handoff links | `33142685300` |
| `RESEND_API_KEY` | Send real emails via Resend | Logged previews in `data/emails/` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Alternative SMTP delivery via Nodemailer | Logged previews |
| `CHAT_RATE_LIMIT_PER_MIN` | Per-IP rate limit on `/api/chat` | `20` |

---

## How to Customize Content

- **Brand, contact, & hero media:** Edit `src/lib/site.ts`. Set `heroVideoUrl` to an MP4/WebM URL to swap from the Ken Burns still sequence to a looping background film.
- **AI knowledge base:** Edit `src/data/knowledge-base.json` (services, starting-from USD ranges, destinations, travel policy, process, FAQs, and guardrails). Changes apply immediately to both Live LLM and Demo Mode.
- **Real weddings & destinations:** Edit `src/data/weddings.ts` to replace placeholder Unsplash images, vendor credits, film posters, and map pins.
- **Packages, process, FAQs, team & press:** Edit `src/data/packages.ts`.
- **Journal essays:** Edit `src/data/journal.ts`.
- **Translations & RTL:** Edit `src/lib/i18n.ts` (`en`, `fr`, `es`, `hi`, `ar`).
- **Currencies:** Edit `src/lib/currency.ts` (`USD`, `EUR`, `GBP`, `AED`, `INR`).

---

## Pages & API Routes

- `/` — Editorial Home (Hero, Counters, Press, Featured Weddings, Approach, Destination Map, Packages Teaser, Testimonials, Journal, CTA)
- `/portfolio` — Filterable archive (Destination, Style, Type) + keyboard-navigable lightbox
- `/weddings/[slug]` — Full story, film preview modal, gallery, vendor credits, "Plan something similar" AI context CTA
- `/experience` — Currency-aware collections, 5-step process timeline, FAQ accordion
- `/about` — Team, philosophy, awards, press
- `/journal` & `/journal/[slug]` — Editorial journal index and articles
- `/contact` — Full enquiry form fallback + timezone-aware consultation slot picker
- `/privacy` — Privacy policy & consent note
- `/admin` — Password-protected Studio Portal (enquiries, structured briefs, email previews, transcripts)
- `POST /api/chat` — Streaming, rate-limited AI concierge route
- `POST /api/leads` — Consent-validated lead storage + studio/couple email dispatch
- `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/leads`

---

## Deployment
Deploy cleanly to **Vercel** (recommended):
1. Push this repository to GitHub.
2. Import into Vercel and configure your environment variables (`GEMINI_API_KEY` or `OPENAI_API_KEY`, `ADMIN_PASSWORD`, `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`).
3. For serverless persistence across deployments, swap `src/lib/leads-store.ts` from local JSON to Postgres (Neon/Supabase) or Vercel KV.

---

## Placeholder Notice
All couple names, testimonials, venue credits, and Unsplash photography are high-resolution placeholders prepared for demo purposes. Replace them with licensed studio imagery before launching publicly.

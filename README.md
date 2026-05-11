# WorthWise — Know your worth before accepting theirs.

AI-powered career & financial confidence intelligence for the next generation of women.

Built for **FidHacks** — Fidelity's hackathon focused on empowering Gen-Z women with financial confidence, career growth, and independence.

---

## What it is

WorthWise is **not** a budgeting app. It's an emotional-intelligence layer on top of the moments that quietly shape a woman's earning trajectory — her first internship offer, her first negotiation, her first "fast-paced environment."

### Core features

1. **Worth Index™** — One score (0-100) across six dimensions: compensation fairness, growth, balance, benefits, negotiation upside, and independence potential.
2. **Real Value Calculator** — Strips the headline number down to what the offer actually pays after tax, rent, commute, and unpaid overtime risk.
3. **Offer Translator** — 401(k), RSUs, vesting, sign-on, clawback — explained like an older sister would.
4. **Confidence Gap AI** — Paste a draft negotiation email; we flag hedging language and rewrite it with quiet authority.
5. **Negotiation Copilot** — Live AI roleplay with a realistic recruiter, plus a custom ask range and leverage points.
6. **Future Path Simulator** — Cinematic 10-year projection of two paths: accept-as-is vs. negotiate.
7. **Hidden Red Flag Detector** — Surfaces "wear many hats," "fast-paced," vague hours, and other risk-signal phrases.

---

## Tech

- **Next.js 16** (App Router) + React 19
- **Tailwind CSS v4**
- **Motion (Framer Motion)** for cinematic animation
- **AI SDK v6** with **Vercel AI Gateway** for unified model routing
- **Zod** structured output schemas
- **TypeScript** end-to-end

The app is **demo-resilient**: it ships with a polished mock analysis so the entire experience works with no API key. Set `AI_GATEWAY_API_KEY` to enable real LLM-powered analysis of any pasted offer.

---

## Local dev

```bash
npm install
cp .env.example .env.local   # optional — set your AI Gateway key
npm run dev
```

Open `http://localhost:3000`.

---

## Deploy to Vercel

```bash
vercel
```

Set `AI_GATEWAY_API_KEY` in your Vercel project (Settings → Environment Variables) — the AI Gateway handles model routing, observability, and zero-data-retention automatically.

---

## Architecture notes

- `app/page.tsx` — Landing
- `app/analyze/page.tsx` — Offer input + loading choreography
- `app/results/page.tsx` — Orchestrates all six feature components
- `app/api/analyze` — Structured Worth Index analysis (Zod-validated)
- `app/api/confidence` — Confidence Gap rewrite
- `app/api/copilot` — Recruiter roleplay
- `components/results/*` — Each feature is its own animated component
- `lib/sample-data.ts` — Demo fallback so the app feels alive without an API key

The goal: **demo-quality polish over backend perfection.**

Made for the next generation of women who deserve to walk in already knowing the answer.

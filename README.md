# NEEV — Your Financial Second Opinion

A financial **decision-support and verification layer**. Before someone invests, borrows,
insures, or commits to a financial product, Neev takes the offer plus their financial context,
makes the unknowns visible, tests the assumptions, and produces a plain-language **Decision
Brief** with the questions to verify before committing.

> Principle: *"Don't answer before understanding the decision."*

This is an early-stage **prototype for demo/validation** (Team FinSight, EUREKA). It is not
regulated financial advice and does not sell products.

## What's inside

**Core decision flow (9 steps)**
1. Landing → 2. Offer input (paste / upload / demo) → 3. Extracted terms → 4. Financial context
→ 5. Known / Estimated / Unknown → 6. Decision readiness → 7. Risk & trade-offs
→ 8. "What changes the decision?" scenario simulator → 9. Verify questions → **Decision Brief**

**Supporting modules**
- **Scam & Pressure Check** (`src/engine/scamCheck.ts`) — paste a suspicious message; a
  transparent rule engine flags fraud/pressure signals, explains *why* each is risky, and
  returns a verification checklist.
- **Safety Nets & Protection** (`src/engine/safetyNets.ts`) — surfaces context-relevant Indian
  public schemes (PM-JAY, PMJJBY, PMSBY, APY) as *educational relevance*, always pointing to the
  official source for eligibility.
- **Financial Education layer** (`src/engine/glossary.ts`) — contextual concept explanations
  ("Concepts behind this decision") tied to the current offer.

**Design principle:** high-stakes math and product rules are **deterministic** (see
`src/engine/`), not model-generated — so every number is reproducible and explainable via the
"Why?" panels.

## Run locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

Then open http://localhost:5173. No API keys or backend required — the prototype runs entirely
in the browser.

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Tech

React 18 + TypeScript + Vite + Tailwind CSS v4 + lucide-react. State is in-memory (no
persistence); the demo persona (Priya) and the fictional "SecureFuture" offer live in
`src/data/demoScenario.ts`.

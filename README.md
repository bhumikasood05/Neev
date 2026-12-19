# NEEV — Your Financial Second Opinion

> **Attribution & Scope Note:** This repository is a collaborative fork of [`ipshitabhardwaj/Neev`](https://github.com/ipshitabhardwaj/Neev) (Team FinSight, EUREKA). It is an early-stage **demo/validation prototype** — **not** regulated financial advice, and it does not sell products or connect to a live backend.

A financial **decision-support and verification layer**. Before someone invests, borrows, insures, or commits to a financial product, Neev takes the offer plus their financial context, makes the unknowns visible, tests the assumptions, and produces a plain-language **Decision Brief** with the questions to verify before committing.

> Principle: *"Don't answer before understanding the decision."*

---

## Key Features

### Core 9-Step Decision Flow
1. **Landing** → clear overview and demo entry point
2. **Offer Input** → paste, upload, or load the fictional demo scenario
3. **Extracted Terms** → structured breakdown of financial product terms
4. **Financial Context** → income, savings, and existing debt inputs
5. **Known / Estimated / Unknown** → surfaces missing information explicitly
6. **Decision Readiness** → structured readiness assessment before committing
7. **Risk & Trade-offs** → clear downside and assumption visibility
8. **Scenario Simulator** → *"What changes the decision?"* interactive sensitivity checks
9. **Verification Questions & Decision Brief** → actionable checklist + plain-language summary

### Supporting Modules
- **Scam & Pressure Check** (`src/engine/scamCheck.ts`) — transparent rule engine that flags fraud/pressure signals, explains *why* each is risky, and returns a verification checklist.
- **Safety Nets & Protection** (`src/engine/safetyNets.ts`) — surfaces context-relevant Indian public schemes (PM-JAY, PMJJBY, PMSBY, APY) as *educational relevance*, pointing to official sources for eligibility.
- **Financial Education Layer** (`src/engine/glossary.ts`) — contextual explanations tied to the current offer.

**Design Principle:** High-stakes math and product rules are **deterministic** (in `src/engine/`), not LLM-generated — so every number is reproducible and explainable via the **"Why?"** modal panels.

---

## Tech Stack (Verified from Code)

- **Frontend:** React 18, TypeScript 5.6, Vite 5, Tailwind CSS v4, Lucide React
- **State:** Client-side in-memory React state (no backend, no API keys required)
- **Demo Data:** Fictional persona (Priya) and fictional "SecureFuture" offer in `src/data/demoScenario.ts`

---

## Project Structure

```text
Neev/
├── src/
│   ├── components/
│   │   ├── common/          # Header, Footer, Badge, StepNav, StepHeader, WhyModal
│   │   └── steps/           # 11 focused views for the 9-step flow + Scam Check
│   ├── data/
│   │   └── demoScenario.ts  # Fictional demo persona & sample offer
│   ├── engine/              # Deterministic calculations, extractor, glossary,
│   │                        # readiness, safetyNets, scamCheck, scenarios
│   ├── types/               # Shared TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Run Locally

**Prerequisites:** Node.js 18+

```bash
git clone https://github.com/bhumikasood05/Neev.git
cd Neev
npm install
npm run dev
```

Open `http://localhost:5173`. No API keys or backend required.

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build
```

*(Both `package-lock.json` and `bun.lock` are present from upstream; use `npm install` for standard Node/npm workflows.)*

---

## Limitations & Future Improvements

- **Early prototype:** Data is in-memory only and resets on page refresh.
- **No automated tests yet:** Adding Vitest unit tests for the deterministic modules in `src/engine/` is a high-value next step.
- **No live backend / regulatory API:** Offer extraction is client-side rule logic rather than verified document OCR or live scheme eligibility APIs.
- **Screenshots:** Adding screenshots of the Decision Brief and Scenario Simulator will further improve presentation.

## License

No `LICENSE` file is currently present in the upstream repository (`ipshitabhardwaj/Neev`). Please confirm redistribution and licensing terms with the upstream authors before adding a license file.

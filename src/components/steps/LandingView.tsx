import React from 'react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ShieldAlert,
  Search,
  Sliders,
  Eye,
  Scale,
  ListChecks,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Cpu,
  Gauge,
} from 'lucide-react';

interface LandingViewProps {
  onStart: () => void;
  onLoadDemo: () => void;
  onOpenScamCheck: () => void;
}

const FLOW = [
  { label: 'Question', icon: Search },
  { label: 'Context', icon: Eye },
  { label: 'Unknowns', icon: AlertTriangle },
  { label: 'Readiness', icon: Gauge },
  { label: 'Compare', icon: Scale },
  { label: 'Verify', icon: ListChecks },
  { label: 'Act', icon: CheckCircle2 },
];

const PRINCIPLES = [
  {
    n: '01',
    title: 'Understand',
    icon: Eye,
    body: 'Turn dense brochures and sales promises into clear, structured, plain-language terms you can actually reason about.',
  },
  {
    n: '02',
    title: 'Check',
    icon: Scale,
    body: 'Separate what is Known, what is only Estimated, and what stays Unknown — and flag the unknowns that could change your decision.',
  },
  {
    n: '03',
    title: 'Decide',
    icon: Sliders,
    body: 'Simulate what changes when income or debt shifts, then walk away with a prioritized brief of what to verify before you commit.',
  },
];

export const LandingView: React.FC<LandingViewProps> = ({ onStart, onLoadDemo, onOpenScamCheck }) => {
  return (
    <div id="view-landing" className="w-full">
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden">
        <div className="dot-texture absolute inset-0 opacity-60" aria-hidden />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 relative">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
            {/* Left: copy */}
            <div className="space-y-7 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[var(--border)] text-[var(--muted)] text-xs font-semibold tracking-wide shadow-soft animate-fade-up">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Independent Decision Verification Layer
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.04] animate-fade-up delay-1 font-['Space_Grotesk'] text-[var(--ink)]">
                Your Financial
                <br />
                <span className="text-accent">Second Opinion</span>
              </h1>

              <p className="text-lg sm:text-xl text-[var(--ink-soft)] leading-relaxed animate-fade-up delay-2">
                Before you invest, borrow, insure or commit — Neev shows you what the decision
                actually means <span className="text-[var(--ink)] font-semibold">for you</span>, and
                what to verify first.
              </p>

              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--faint)] font-bold animate-fade-up delay-3">
                Don't answer before understanding the decision.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 animate-fade-up delay-4">
                <button
                  id="btn-landing-check-decision"
                  onClick={onStart}
                  className="btn-primary px-7 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Check a financial decision</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="btn-landing-load-demo"
                  onClick={onLoadDemo}
                  className="btn-ghost px-6 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span>Load Demo — Priya's Story</span>
                </button>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-[var(--muted)] animate-fade-up delay-5">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-accent" /> No product sales</span>
                <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-accent" /> Deterministic math engine</span>
                <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-accent" /> Privacy-first</span>
              </div>

              <button
                id="btn-landing-scam-check"
                onClick={onOpenScamCheck}
                className="inline-flex items-center gap-2 text-xs font-semibold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-full px-4 py-1.5 transition-colors cursor-pointer animate-fade-up delay-6"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Got a suspicious message? Run a Scam &amp; Pressure Check</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right: floating product preview */}
            <div className="relative animate-fade-in delay-3 hidden sm:block">
              <HeroPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== REASONING FLOW ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
              How Neev thinks
            </span>
            <span className="text-[11px] text-[var(--faint)] hidden sm:inline">
              — a structured decision process, not “question → answer”
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
            {FLOW.map((step, i) => (
              <React.Fragment key={step.label}>
                <div className="flex flex-col items-center gap-1.5 shrink-0 px-1">
                  <div className="w-11 h-11 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] flex items-center justify-center text-[var(--ink-soft)]">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--muted)]">{step.label}</span>
                </div>
                {i < FLOW.length - 1 && (
                  <div className="flex-1 min-w-4 h-px bg-[var(--border-strong)]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PRINCIPLES ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            Built around <span className="text-accent">decision readiness</span>, not access
          </h2>
          <p className="text-[var(--ink-soft)] text-base">
            Most finance apps help you buy, track, or compare. Neev sits between information and
            action — and asks whether you're actually ready to decide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINCIPLES.map((p) => (
            <div key={p.n} className="card card-lift rounded-2xl p-6 space-y-4 group">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-accent-soft text-accent flex items-center justify-center">
                  <p.icon className="w-6 h-6" />
                </div>
                <span className="text-4xl font-extrabold text-[var(--surface-2)] group-hover:text-[#EDEDF2] transition-colors font-['Space_Grotesk']">
                  {p.n}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)]">{p.title}</h3>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== DEMO SPOTLIGHT ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="panel-accent rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-[var(--border)] pb-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase font-bold tracking-widest text-accent">
                <Sparkles className="w-3.5 h-3.5" /> Controlled Demo Scenario
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                Priya's Endowment Plan Dilemma
              </h3>
              <p className="text-sm text-[var(--ink-soft)] max-w-lg">
                Walk the full flow on one realistic, fictional case — from a glossy brochure to a
                one-page decision brief.
              </p>
            </div>
            <button
              id="btn-launch-priya-demo"
              onClick={onLoadDemo}
              className="btn-primary px-6 py-3 rounded-full font-semibold text-sm flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch interactive walkthrough</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 text-xs">
            {[
              { k: 'User', v: 'Self-employed tailor · ₹15k/mo · 1 child', accent: false },
              { k: 'Liquid savings', v: '₹3,000 — covers ~8 days of expenses', accent: false },
              { k: 'The offer', v: 'SecureFuture Plan · ₹2,500/mo · 15 yrs', accent: false },
              { k: 'Core unknown', v: 'Debt rate & guaranteed surrender value', accent: true },
            ].map((c) => (
              <div key={c.k} className="bg-white rounded-xl p-4 border border-[var(--border)] shadow-soft">
                <span className="text-[var(--faint)] block mb-1.5 uppercase tracking-wider text-[10px] font-bold">{c.k}</span>
                <p className={`font-semibold ${c.accent ? 'text-rose-600' : 'text-[var(--ink)]'}`}>{c.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* --------------------------------------------------------------------------
   Floating "Decision Brief" preview — light, premium
   ------------------------------------------------------------------------ */
const HeroPreview: React.FC = () => {
  return (
    <div className="relative mx-auto max-w-sm">
      {/* soft glow */}
      <div className="absolute -inset-8 bg-[radial-gradient(closest-side,rgba(79,70,229,0.10),transparent)] rounded-full" aria-hidden />

      {/* main card */}
      <div className="relative bg-white rounded-2xl p-5 shadow-lift border border-[var(--border)] animate-float">
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[var(--ink)] flex items-center justify-center font-bold text-white text-sm font-['Space_Grotesk']">N</div>
            <span className="text-sm font-bold tracking-tight text-[var(--ink)]">Decision Brief</span>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            PARTIAL
          </span>
        </div>

        {/* readiness meter */}
        <div className="py-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-[var(--muted)]">
            <span className="uppercase tracking-wider font-semibold">Decision readiness</span>
            <span className="font-bold text-[var(--ink)]">50%</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--surface-2)] overflow-hidden">
            <div className="h-full rounded-full bg-amber-400" style={{ width: '50%' }} />
          </div>
        </div>

        {/* K / E / U rows */}
        <div className="space-y-2 py-1">
          {[
            { c: 'bg-emerald-500', l: 'Known', v: 'Income, premium, term', n: 4 },
            { c: 'bg-sky-500', l: 'Estimated', v: 'Surplus, buffer, burden', n: 4 },
            { c: 'bg-rose-500', l: 'Unknown', v: 'Guaranteed value, debt APR', n: 4 },
          ].map((r) => (
            <div key={r.l} className="flex items-center gap-3 rounded-lg bg-[var(--surface-2)] px-3 py-2">
              <span className={`w-2 h-2 rounded-full ${r.c}`} />
              <div className="flex-1 min-w-0">
                <span className="text-[11px] font-semibold text-[var(--ink)]">{r.l}</span>
                <p className="text-[10px] text-[var(--muted)] truncate">{r.v}</p>
              </div>
              <span className="text-xs font-bold text-[var(--ink-soft)]">{r.n}</span>
            </div>
          ))}
        </div>

        {/* critical unknown callout */}
        <div className="mt-2 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
          <p className="text-[10.5px] text-rose-800 leading-snug">
            <span className="font-bold">Decision-critical:</span> the debt interest rate could flip
            the recommendation.
          </p>
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-6 top-8 bg-white rounded-xl px-3 py-2 shadow-lift border border-[var(--border)] animate-float-slow hidden lg:flex items-center gap-2">
        <span className="text-[10px] font-bold text-[var(--faint)] uppercase">Claimed</span>
        <span className="text-xs font-bold text-[var(--ink)]">₹6,00,000</span>
      </div>
      <div className="absolute -right-4 bottom-10 bg-white rounded-xl px-3 py-2 shadow-lift border border-[var(--border)] animate-float hidden lg:flex items-center gap-2">
        <Gauge className="w-3.5 h-3.5 text-accent" />
        <span className="text-[11px] font-semibold text-[var(--ink-soft)]">Verify before commit</span>
      </div>
    </div>
  );
};

import React from 'react';
import {
  Printer,
  Share2,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  FileText,
  ShieldAlert,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  User,
  Sliders,
  Umbrella,
  BookOpen,
} from 'lucide-react';
import {
  FinancialOffer,
  UserFinancialContext,
  SimulationState,
  VerificationQuestion,
  WhyExplanation,
} from '../../types';
import {
  calculateMetrics,
  formatINR,
  getMetricExplanation,
} from '../../engine/calculations';
import { evaluateDecisionReadiness } from '../../engine/readiness';
import { getRelevantSafetyNets } from '../../engine/safetyNets';
import { getConceptsForDecision } from '../../engine/glossary';
import { Badge } from '../common/Badge';

interface DecisionBriefViewProps {
  offer: FinancialOffer;
  user: UserFinancialContext;
  simulation: SimulationState;
  questions: VerificationQuestion[];
  onBackToSimulator: () => void;
  onRestart: () => void;
  onOpenWhy: (explanation: WhyExplanation) => void;
}

export const DecisionBriefView: React.FC<DecisionBriefViewProps> = ({
  offer,
  user,
  simulation,
  questions,
  onBackToSimulator,
  onRestart,
  onOpenWhy,
}) => {
  const metrics = calculateMetrics(
    simulation.monthlyIncome,
    user.monthlyExpenses,
    simulation.currentSavings,
    simulation.monthlyPremium
  );

  const readiness = evaluateDecisionReadiness(
    offer,
    { ...user, monthlyIncome: simulation.monthlyIncome, currentSavings: simulation.currentSavings },
    simulation.debtInterestRate
  );

  const topProviderQuestions = questions
    .filter((q) => q.target === 'PROVIDER' && q.priority === 'HIGH')
    .slice(0, 3);

  const safetyNets = getRelevantSafetyNets(user);
  const concepts = getConceptsForDecision();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="view-decision-brief" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      {/* Top Action Bar (Print / PDF / Back) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
        <button
          id="btn-back-from-brief"
          onClick={onBackToSimulator}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 self-start cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Edit Scenario Parameters</span>
        </button>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            id="btn-print-brief"
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print / Save PDF</span>
          </button>

          <button
            id="btn-restart-demo"
            onClick={onRestart}
            className="btn-primary px-5 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>New Decision</span>
          </button>
        </div>
      </div>

      {/* Main Printable Brief Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-lift space-y-8 print:p-0 print:border-none print:shadow-none text-slate-900">
        {/* Document Header */}
        <div className="border-b border-slate-200 pb-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--ink)] text-white flex items-center justify-center font-bold text-base font-['Space_Grotesk']">
                N
              </div>
              <span className="text-lg font-extrabold tracking-tight font-['Space_Grotesk'] text-slate-900">
                NEEV
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Brief ID: NV-2026-{offer.id.slice(-6)}
            </span>
          </div>

          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-800 block">
              Confidential Financial Second Opinion
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Decision Brief
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              A clearer picture before you commit • Generated for {user.personaName || 'Client'}
            </p>
          </div>
        </div>

        {/* Section 1: What You're Considering & Decision Readiness */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Proposal Summary */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Proposal Evaluated
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                Fictional Demo Offer
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{offer.productName}</h3>
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div>
                <span className="text-slate-500 block">Monthly Premium:</span>
                <span className="font-bold text-slate-900">{formatINR(simulation.monthlyPremium)}/mo</span>
              </div>
              <div>
                <span className="text-slate-500 block">Policy Term:</span>
                <span className="font-bold text-slate-900">{offer.policyTermYears} Years</span>
              </div>
              <div>
                <span className="text-slate-500 block">Payment Term:</span>
                <span className="font-bold text-slate-900">{offer.paymentTermYears} Years</span>
              </div>
              <div>
                <span className="text-slate-500 block">Claimed Maturity:</span>
                <span className="font-bold text-slate-900">{formatINR(offer.claimedMaturity)} (Illustrative)</span>
              </div>
            </div>
          </div>

          {/* Decision Readiness */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-300 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
                Decision Readiness
              </span>
              <Badge status={readiness.status} size="md" />
            </div>
            <h3 className="text-lg font-bold text-amber-950">{readiness.headline}</h3>
            <p className="text-xs text-amber-900/90 leading-relaxed">
              <strong>Reason:</strong> Several decision-critical facts remain unverified. Committing now locks recurring capital into an illiquid plan without guaranteed terms.
            </p>
          </div>
        </div>

        {/* Section 2: Your Financial Baseline vs Simulated Parameters */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-150 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Your Financial Picture
            </span>
            <span className="text-[11px] text-slate-500">
              {user.occupation} • 1 Dependent • {user.healthInsurance === 'None' ? 'No Health Cover' : user.healthInsurance}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Monthly Income</span>
              <span className="text-base font-bold text-slate-900">{formatINR(simulation.monthlyIncome)}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Monthly Expenses</span>
              <span className="text-base font-bold text-slate-900">{formatINR(user.monthlyExpenses)}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Liquid Savings</span>
              <span className="text-base font-bold text-slate-900">{formatINR(simulation.currentSavings)}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <span className="text-slate-500 block">Outstanding Debt</span>
              <span className="text-base font-bold text-slate-900">
                {formatINR(user.outstandingDebt)}
                <span className="text-[10px] font-normal text-rose-600 block">
                  Rate: {simulation.debtInterestRate === null ? 'UNKNOWN' : `${simulation.debtInterestRate}% p.a.`}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Section 3: Known, Estimated, and Unknown Synthesis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* What We Know */}
          <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
            <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-xs uppercase">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>What We Know</span>
            </div>
            <ul className="space-y-1.5 text-slate-700 list-disc list-inside text-[11px]">
              <li>Income is {formatINR(simulation.monthlyIncome)}/mo</li>
              <li>Essential living cost is {formatINR(user.monthlyExpenses)}/mo</li>
              <li>Plan requires {formatINR(simulation.monthlyPremium)}/mo for 10 years</li>
              <li>Holding period is 15 years</li>
            </ul>
          </div>

          {/* What Is Estimated */}
          <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-2">
            <div className="flex items-center gap-1.5 text-blue-900 font-bold text-xs uppercase">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>What Is Estimated</span>
            </div>
            <ul className="space-y-1.5 text-slate-700 list-disc list-inside text-[11px]">
              <li>Monthly surplus: {formatINR(metrics.monthlySurplus)}</li>
              <li>Premium burden: {metrics.premiumBurdenPercent.toFixed(1)}% of income</li>
              <li>Remaining buffer: {formatINR(metrics.remainingCashFlow)}/mo</li>
              <li>Emergency coverage: {metrics.savingsCoverageMonths.toFixed(1)} months</li>
            </ul>
          </div>

          {/* What Is Still Unknown */}
          <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 space-y-2">
            <div className="flex items-center gap-1.5 text-rose-900 font-bold text-xs uppercase">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>What Is Unknown</span>
            </div>
            <ul className="space-y-1.5 text-slate-700 list-disc list-inside text-[11px]">
              <li>Guaranteed maturity vs bonus ratio</li>
              <li>Surrender schedule in years 1–5</li>
              <li>Effective debt interest rate (APR)</li>
              <li>Fee drag and allocation charges</li>
            </ul>
          </div>
        </div>

        {/* Section 4: Biggest Trade-Offs */}
        <div className="panel-accent p-6 rounded-2xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Core Analytical Trade-offs
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-white border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">1. Cash-Flow & Lapse Risk</span>
              <p className="text-[var(--ink-soft)] leading-relaxed">
                The {formatINR(simulation.monthlyPremium)}/month premium consumes {metrics.premiumBurdenPercent.toFixed(1)}% of income. With only {formatINR(metrics.remainingCashFlow)} leftover, a minor income dip forces default.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">2. Liquidity Vulnerability</span>
              <p className="text-[var(--ink-soft)] leading-relaxed">
                Liquid savings of {formatINR(simulation.currentSavings)} cover only {(metrics.savingsCoverageMonths * 30).toFixed(0)} days of living costs. Committing to a 15-year illiquid lock-in leaves zero safety cushion.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">3. Debt Cost vs Investment Return</span>
              <p className="text-[var(--ink-soft)] leading-relaxed">
                {simulation.debtInterestRate !== null && simulation.debtInterestRate >= 18
                  ? `Your debt rate is ${simulation.debtInterestRate}%. Repaying it yields a guaranteed ${simulation.debtInterestRate}% return, beating this non-guaranteed plan.`
                  : 'If the existing ₹30,000 debt carries an interest rate >12%, clearing it delivers a risk-free return superior to any savings plan.'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">4. Contract Illusions</span>
              <p className="text-[var(--ink-soft)] leading-relaxed">
                The ₹6,00,000 maturity is an unverified sales illustration. Regulatory net returns on traditional plans average 4.5%–5.5% after commissions.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Top 3 Verification Questions Before Committing */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-150 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Top 3 Questions to Ask Before You Commit
            </span>
            <span className="text-xs text-slate-500">Official written answers required</span>
          </div>

          <div className="space-y-3 text-xs">
            {topProviderQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
              >
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-sm">{q.question}</p>
                  <p className="text-slate-500 text-xs">{q.whyItMatters}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5b: Safety Nets & Protection Information (§17) */}
        {safetyNets.length > 0 && (
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-150 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Umbrella className="w-4 h-4 text-emerald-700" />
                Safety Nets You May Be Missing
              </span>
              <span className="text-[11px] text-slate-500">Educational relevance — verify eligibility officially</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Based on your context, these low-cost public protection schemes may be worth
              checking <em>before</em> committing to a large long-term plan. Neev shows relevance,
              not eligibility — always confirm on the official source.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {safetyNets.map((scheme) => (
                <div
                  key={scheme.id}
                  className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-200 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 text-sm">{scheme.shortName}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-emerald-200 text-emerald-800 uppercase tracking-wider">
                      {scheme.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 -mt-1">{scheme.name}</p>
                  <p className="text-xs text-slate-700 leading-relaxed">{scheme.relevanceReason}</p>
                  <div className="text-[11px] text-slate-600 pt-1 border-t border-emerald-200/60">
                    <span className="font-semibold text-emerald-900">Indicative cost:</span>{' '}
                    {scheme.indicativeCost}
                  </div>
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 no-print"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Verify at {scheme.officialSource}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 5c: Financial Education — Concepts behind this decision (§18) */}
        <div className="p-6 rounded-2xl bg-blue-50/40 border border-blue-200 space-y-4">
          <div className="flex items-center justify-between border-b border-blue-200/60 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-700" />
              Concepts Behind This Decision
            </span>
            <span className="text-[11px] text-blue-700/80">Learn the terms that shaped this brief</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {concepts.map((c) => (
              <div key={c.id} className="p-4 rounded-xl bg-white border border-blue-100 space-y-1.5">
                <span className="font-bold text-slate-900 text-sm block">{c.term}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{c.plainMeaning}</p>
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  <strong>Why it matters here:</strong> {c.whyItMattersHere}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 6: Suggested Next Step (Cautious, Non-prescriptive) */}
        <div className="panel-accent p-6 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-accent font-extrabold text-sm uppercase tracking-wider">
            <ShieldCheck className="w-5 h-5" />
            <span>Neev Suggested Next Step</span>
          </div>

          <h3 className="text-xl font-extrabold text-[var(--ink)]">
            “Don't commit yet. Verify the decision-critical terms first.”
          </h3>

          <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
            <strong className="text-[var(--ink)]">Neev cannot determine the decision confidently yet because several facts could materially change the outcome.</strong>
          </p>

          <div className="text-xs text-[var(--muted)] pt-3 border-t border-[var(--border)] leading-relaxed">
            Take this Decision Brief to your insurance agent, request the signed Benefit Illustration (4% and 8% tables), verify your loan APR, and establish at least 1–2 months of liquid emergency funds before locking cash away for 15 years.
          </div>
        </div>

        {/* Brief Footer & Stamp */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">NEEV DECISION LAYER</span>
            <span>•</span>
            <span>Deterministic Math Engine</span>
          </div>
          <span>Decision support document — not regulated investment advice</span>
        </div>
      </div>
    </div>
  );
};

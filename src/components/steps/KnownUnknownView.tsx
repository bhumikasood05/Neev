import React, { useState } from 'react';
import { CheckCircle, AlertOctagon, Info } from 'lucide-react';
import { FinancialOffer, UserFinancialContext, WhyExplanation } from '../../types';
import { formatINR, calculateMetrics, getMetricExplanation } from '../../engine/calculations';
import { DEMO_CRITICAL_UNKNOWNS } from '../../data/demoScenario';
import { Badge } from '../common/Badge';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface KnownUnknownViewProps {
  offer: FinancialOffer;
  user: UserFinancialContext;
  onNext: () => void;
  onBack: () => void;
  onOpenWhy: (explanation: WhyExplanation) => void;
}

export const KnownUnknownView: React.FC<KnownUnknownViewProps> = ({
  offer,
  user,
  onNext,
  onBack,
  onOpenWhy,
}) => {
  const metrics = calculateMetrics(
    user.monthlyIncome,
    user.monthlyExpenses,
    user.currentSavings,
    offer.monthlyPremium
  );

  const [expandedUnknownId, setExpandedUnknownId] = useState<string>('unknown-debt-rate');

  return (
    <div id="view-known-unknown" className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10 animate-fade-up">
      <StepHeader
        step="Step 4 of 8"
        title="What do we actually know?"
        subtitle="Before evaluating an offer, Neev separates verified hard facts from calculated estimates and missing unknowns."
        accent="sky"
      />

      {/* 3 Distinct Columns: Known / Estimated / Unknown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: KNOWN */}
        <div className="card card-lift rounded-2xl p-6 !border-emerald-200/80 space-y-4 relative overflow-hidden animate-fade-up delay-1">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-600" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-bold text-slate-900">KNOWN</h3>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
              Verified Inputs
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Facts directly confirmed by the user or explicitly stated in the offer contract.
          </p>

          <div className="space-y-2.5 pt-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <span className="text-slate-600">Monthly Income</span>
              <span className="font-bold text-slate-900">{formatINR(user.monthlyIncome)}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <span className="text-slate-600">Monthly Expenses</span>
              <span className="font-bold text-slate-900">{formatINR(user.monthlyExpenses)}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <span className="text-slate-600">Current Liquid Savings</span>
              <span className="font-bold text-slate-900">{formatINR(user.currentSavings)}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <span className="text-slate-600">Monthly Plan Premium</span>
              <span className="font-bold text-slate-900">{formatINR(offer.monthlyPremium)}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <span className="text-slate-600">Policy Term</span>
              <span className="font-bold text-slate-900">{offer.policyTermYears} Years</span>
            </div>
          </div>
        </div>

        {/* Column 2: ESTIMATED */}
        <div className="card card-lift rounded-2xl p-6 !border-blue-200/80 space-y-4 relative overflow-hidden animate-fade-up delay-2">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-600" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              <h3 className="text-base font-bold text-slate-900">ESTIMATED</h3>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
              Formulas
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Values calculated using deterministic arithmetic and transparent planning heuristics.
          </p>

          <div className="space-y-2.5 pt-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <div>
                <span className="text-slate-600 block">Monthly Surplus</span>
                <span className="text-[10px] text-slate-400">Income − Expenses</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">{formatINR(metrics.monthlySurplus)}</span>
                <button
                  id="btn-why-surplus"
                  onClick={() => onOpenWhy(getMetricExplanation('surplus', user.monthlyIncome, user.monthlyExpenses, user.currentSavings, offer.monthlyPremium))}
                  className="text-accent hover:text-[color:var(--accent-hover)] font-semibold underline text-[11px]"
                >
                  Why?
                </button>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <div>
                <span className="text-slate-600 block">Premium Burden</span>
                <span className="text-[10px] text-slate-400">% of monthly income</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">{metrics.premiumBurdenPercent.toFixed(1)}%</span>
                <button
                  id="btn-why-premium-burden"
                  onClick={() => onOpenWhy(getMetricExplanation('premiumBurden', user.monthlyIncome, user.monthlyExpenses, user.currentSavings, offer.monthlyPremium))}
                  className="text-accent hover:text-[color:var(--accent-hover)] font-semibold underline text-[11px]"
                >
                  Why?
                </button>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <div>
                <span className="text-slate-600 block">Remaining Cash Flow</span>
                <span className="text-[10px] text-slate-400">Surplus − Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">{formatINR(metrics.remainingCashFlow)}</span>
                <button
                  id="btn-why-remaining-cashflow"
                  onClick={() => onOpenWhy(getMetricExplanation('remainingCashFlow', user.monthlyIncome, user.monthlyExpenses, user.currentSavings, offer.monthlyPremium))}
                  className="text-accent hover:text-[color:var(--accent-hover)] font-semibold underline text-[11px]"
                >
                  Why?
                </button>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 flex justify-between items-center border border-slate-100">
              <div>
                <span className="text-slate-600 block">Savings Coverage</span>
                <span className="text-[10px] text-slate-400">Survival runway</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">{metrics.savingsCoverageMonths.toFixed(2)} mo</span>
                <button
                  id="btn-why-savings-coverage"
                  onClick={() => onOpenWhy(getMetricExplanation('savingsCoverage', user.monthlyIncome, user.monthlyExpenses, user.currentSavings, offer.monthlyPremium))}
                  className="text-accent hover:text-[color:var(--accent-hover)] font-semibold underline text-[11px]"
                >
                  Why?
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: UNKNOWN */}
        <div className="card card-lift rounded-2xl p-6 !border-rose-200/80 space-y-4 relative overflow-hidden animate-fade-up delay-3">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-600" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-rose-600" />
              <h3 className="text-base font-bold text-slate-900">UNKNOWN</h3>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200">
              Missing Data
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Crucial contractual or cost data missing from the offer or user profile.
          </p>

          <div className="space-y-2 pt-2 text-xs">
            <div className="p-2.5 rounded-lg bg-rose-50/50 border border-rose-100 text-rose-900 flex items-center justify-between">
              <span>Existing Debt APR</span>
              <Badge status="UNKNOWN" size="sm" />
            </div>
            <div className="p-2.5 rounded-lg bg-rose-50/50 border border-rose-100 text-rose-900 flex items-center justify-between">
              <span>Guaranteed Maturity Sum</span>
              <Badge status="UNKNOWN" size="sm" />
            </div>
            <div className="p-2.5 rounded-lg bg-rose-50/50 border border-rose-100 text-rose-900 flex items-center justify-between">
              <span>Surrender Value Schedule</span>
              <Badge status="UNKNOWN" size="sm" />
            </div>
            <div className="p-2.5 rounded-lg bg-rose-50/50 border border-rose-100 text-rose-900 flex items-center justify-between">
              <span>Fee & Charge Deductions</span>
              <Badge status="UNKNOWN" size="sm" />
            </div>
            <div className="p-2.5 rounded-lg bg-rose-50/50 border border-rose-100 text-rose-900 flex items-center justify-between">
              <span>Emergency Liquidity Rights</span>
              <Badge status="UNKNOWN" size="sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Decision-Critical Unknown Deep Dive */}
      <div className="panel-accent rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Decision-Critical Unknown Detection
            </span>
            <h3 className="text-xl font-bold mt-1 text-[var(--ink)]">
              Not all unknowns are equal: 4 factors blocking a safe decision
            </h3>
          </div>
          <span className="text-xs bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1 rounded-full font-semibold self-start sm:self-auto">
            High Impact on Verdict
          </span>
        </div>

        {/* Unknown Accordion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEMO_CRITICAL_UNKNOWNS.map((item) => {
            const isSelected = expandedUnknownId === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setExpandedUnknownId(item.id)}
                className={`p-5 rounded-xl border transition-all cursor-pointer space-y-3 bg-white ${
                  isSelected
                    ? 'border-rose-300 ring-4 ring-rose-100 shadow-soft'
                    : 'border-[var(--border)] hover:border-[var(--border-strong)] hover:shadow-soft'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-[var(--ink)]">{item.title}</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)]">
                    {item.category}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[var(--faint)] block text-[11px]">What is missing:</span>
                    <p className="text-[var(--ink-soft)]">{item.whatIsMissing}</p>
                  </div>

                  <div>
                    <span className="text-rose-600 font-semibold block text-[11px]">Why it matters:</span>
                    <p className="text-[var(--ink-soft)]">{item.whyItMatters}</p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] flex items-start gap-1.5 text-[11px]">
                    <span className="font-semibold shrink-0 text-accent">Action to verify:</span>
                    <span className="text-[var(--ink-soft)]">{item.whatToVerify}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Financial Context"
        onNext={onNext}
        nextLabel="Check decision readiness"
      />
    </div>
  );
};

import React from 'react';
import { AlertTriangle, CheckCircle2, ListChecks } from 'lucide-react';
import { FinancialOffer, UserFinancialContext } from '../../types';
import { evaluateDecisionReadiness } from '../../engine/readiness';
import { Badge } from '../common/Badge';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface DecisionReadinessViewProps {
  offer: FinancialOffer;
  user: UserFinancialContext;
  simulationDebtRate: number | null;
  onNext: () => void;
  onBack: () => void;
}

export const DecisionReadinessView: React.FC<DecisionReadinessViewProps> = ({
  offer,
  user,
  simulationDebtRate,
  onNext,
  onBack,
}) => {
  const readiness = evaluateDecisionReadiness(offer, user, simulationDebtRate);

  return (
    <div id="view-decision-readiness" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      <StepHeader
        step="Step 5 of 8"
        title="Decision Readiness Assessment"
        subtitle="Neev evaluates whether you possess sufficient verified facts to make an informed financial commitment."
        accent="amber"
      />

      {/* Main Decision Readiness Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-amber-300 shadow-lift space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-150 pb-5">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Verification State
            </span>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-extrabold text-slate-900">{readiness.headline}</h3>
              <Badge status={readiness.status} size="lg" />
            </div>
          </div>

          <div className="flex items-center gap-3 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200">
            <div className="text-right">
              <span className="text-[10px] text-amber-800 uppercase font-bold block">
                Verification Completeness
              </span>
              <span className="text-lg font-extrabold text-amber-900">
                {readiness.scorePercentage}% Complete
              </span>
            </div>
          </div>
        </div>

        {/* Readiness Meter */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Critical Information Gaps Exist</span>
            <span>Decision-Ready Threshold (85%+)</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex p-0.5 border border-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                readiness.status === 'READY'
                  ? 'bg-emerald-500'
                  : readiness.status === 'PARTIAL'
                  ? 'bg-amber-500'
                  : 'bg-rose-500'
              }`}
              style={{ width: `${readiness.scorePercentage}%` }}
            />
          </div>
        </div>

        {/* Core Summary Quote */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-800 leading-relaxed">
          "{readiness.summary}"
        </div>

        {/* Why is this partial? & What would improve readiness? */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Left: Why is this partial? */}
          <div className="space-y-3 p-4 rounded-xl bg-amber-50/50 border border-amber-200/80">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>Why is readiness partial?</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-700">
              {readiness.whyPartialReasons.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-900 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: What would improve readiness? */}
          <div className="space-y-3 p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
              <ListChecks className="w-4 h-4 text-emerald-700" />
              <span>What would improve readiness?</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-700">
              {readiness.improvementActions.map((action, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Known & Unknown"
        onNext={onNext}
        nextLabel="See the trade-offs"
      />
    </div>
  );
};

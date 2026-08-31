import React from 'react';
import { HelpCircle } from 'lucide-react';
import { FinancialOffer, UserFinancialContext, WhyExplanation } from '../../types';
import { calculateMetrics, getMetricExplanation } from '../../engine/calculations';
import { generateRiskAnalysis } from '../../engine/readiness';
import { Badge } from '../common/Badge';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface RiskTradeoffViewProps {
  offer: FinancialOffer;
  user: UserFinancialContext;
  simulationDebtRate: number | null;
  onNext: () => void;
  onBack: () => void;
  onOpenWhy: (explanation: WhyExplanation) => void;
}

export const RiskTradeoffView: React.FC<RiskTradeoffViewProps> = ({
  offer,
  user,
  simulationDebtRate,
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

  const risks = generateRiskAnalysis(offer, user, metrics, simulationDebtRate);

  return (
    <div id="view-risk-tradeoff" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      <StepHeader
        step="Step 6 of 8"
        title="What matters before you commit"
        subtitle="Here are the structural risks and pressure points identified across liquidity, cash flow, existing debt, and contract disclosures."
        accent="rose"
      />

      {/* Risk Cards Grid */}
      <div className="space-y-4">
        {risks.map((risk, i) => (
          <div
            key={risk.id}
            className={`card card-lift rounded-2xl p-6 space-y-3 animate-fade-up delay-${Math.min(i + 1, 5)} ${
              risk.level === 'HIGH_CONCERN'
                ? '!border-rose-200 ring-1 ring-rose-100'
                : risk.level === 'MODERATE_PRESSURE'
                ? '!border-amber-200'
                : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {risk.category}
                </span>
                <span className="text-slate-300">•</span>
                <h3 className="text-base font-bold text-slate-900">{risk.headline}</h3>
              </div>
              <Badge status={risk.level} size="md" />
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{risk.reason}</p>

            {risk.formulaKey && (
              <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                <span className="text-slate-400">Deterministic calculation applied</span>
                <button
                  id={`btn-why-${risk.id}`}
                  onClick={() =>
                    onOpenWhy(
                      getMetricExplanation(
                        risk.formulaKey as any,
                        user.monthlyIncome,
                        user.monthlyExpenses,
                        user.currentSavings,
                        offer.monthlyPremium
                      )
                    )
                  }
                  className="text-accent hover:text-[color:var(--accent-hover)] font-semibold underline flex items-center gap-1 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Why this classification?</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Readiness"
        onNext={onNext}
        nextLabel="What changes my decision?"
      />
    </div>
  );
};

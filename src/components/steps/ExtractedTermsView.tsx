import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { FinancialOffer } from '../../types';
import { Badge } from '../common/Badge';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface ExtractedTermsViewProps {
  offer: FinancialOffer;
  onNext: () => void;
  onBack: () => void;
}

export const ExtractedTermsView: React.FC<ExtractedTermsViewProps> = ({
  offer,
  onNext,
  onBack,
}) => {
  return (
    <div id="view-extracted-terms" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      <StepHeader
        step="Step 2 of 8"
        title="Here's what we found in the offer"
        subtitle="We extracted the stated figures from the document and categorized what is explicitly committed versus what remains unverified."
      />

      {/* Product Summary Header Card */}
      <div className="card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
            Offer Evaluated
          </span>
          <h3 className="text-xl font-bold text-slate-900">{offer.productName}</h3>
          <p className="text-xs text-slate-500">{offer.category} • {offer.providerName || 'Provider unlisted'}</p>
        </div>
        {offer.isDemo && (
          <span className="px-3 py-1 bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold rounded-lg self-start sm:self-auto">
            Fictional Demo Offer
          </span>
        )}
      </div>

      {/* Critical Note: Stated vs Guaranteed */}
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-300 text-amber-950 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-bold text-amber-900 text-sm">
            Important: A stated value is not necessarily a guaranteed outcome.
          </p>
          <p className="text-amber-800/90 leading-relaxed">
            In non-linked endowment plans, "projected payouts" and "illustrative returns" are optimistic sales estimates tied to future discretionary bonuses, not contractual guarantees.
          </p>
        </div>
      </div>

      {/* Extracted Terms Table */}
      <div className="card rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Extracted Contract Term
          </span>
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Verification Status
          </span>
        </div>

        <div className="divide-y divide-slate-150">
          {offer.extractedTerms.map((term) => (
            <div
              key={term.id}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
            >
              <div className="space-y-1 max-w-lg">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">{term.label}</span>
                  {term.isCritical && (
                    <span className="text-[10px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded border border-rose-200 font-bold uppercase">
                      Decision Critical
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{term.explanation}</p>
                {term.sourceSnippet && (
                  <p className="text-[11px] font-mono text-slate-400">
                    Source: "{term.sourceSnippet}"
                  </p>
                )}
              </div>

              <div className="flex sm:flex-col items-start sm:items-end justify-between gap-1.5 shrink-0">
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {term.displayValue}
                </span>
                <Badge status={term.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Offer Input"
        onNext={onNext}
        nextLabel="Add my financial context"
      />
    </div>
  );
};

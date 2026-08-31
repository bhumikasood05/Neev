import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  UserCheck,
  Building,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { VerificationQuestion } from '../../types';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface VerificationQuestionsViewProps {
  questions: VerificationQuestion[];
  onToggleVerified: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const VerificationQuestionsView: React.FC<VerificationQuestionsViewProps> = ({
  questions,
  onToggleVerified,
  onNext,
  onBack,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const providerQuestions = questions.filter((q) => q.target === 'PROVIDER');
  const selfQuestions = questions.filter((q) => q.target === 'SELF');

  const verifiedCount = questions.filter((q) => q.verifiedStatus).length;

  return (
    <div id="view-verification-questions" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      <StepHeader
        step="Step 8 of 8 • Verification Strategy"
        title="Questions to ask before you commit"
        subtitle="Do not sign or transfer funds until these specific contractual items are clarified in writing."
        right={
          <div className="px-3.5 py-2 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>
              {verifiedCount} of {questions.length} Verified
            </span>
          </div>
        }
      />

      {/* Section 1: Questions for the Financial Provider / Agent */}
      <div className="card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-150 pb-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
            <Building className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Questions for the Sales Agent / Insurance Provider
            </h3>
            <p className="text-xs text-slate-500">
              Request these answers in the official signed policy illustration.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-150">
          {providerQuestions.map((q, idx) => {
            const isExpanded = expandedId === q.id;

            return (
              <div key={q.id} className="py-3.5 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div
                    onClick={() => onToggleVerified(q.id)}
                    className="flex items-start gap-3 cursor-pointer flex-1 group"
                  >
                    <button
                      id={`check-question-${q.id}`}
                      type="button"
                      className="mt-0.5 text-slate-400 group-hover:text-emerald-600 transition-colors"
                    >
                      {q.verifiedStatus ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-50" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300" />
                      )}
                    </button>
                    <div>
                      <p
                        className={`text-sm font-semibold leading-snug transition-colors ${
                          q.verifiedStatus
                            ? 'line-through text-slate-400 font-normal'
                            : 'text-slate-900 group-hover:text-emerald-950'
                        }`}
                      >
                        {idx + 1}. {q.question}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="text-slate-400 hover:text-slate-700 p-1 text-xs flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <span className="text-[11px] font-medium hidden sm:inline">
                      {isExpanded ? 'Hide' : 'Why ask?'}
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="ml-8 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                    <span className="font-bold text-slate-800 text-[11px] block">
                      Why this matters to your outcome:
                    </span>
                    <p>{q.whyItMatters}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Questions to verify for yourself */}
      <div className="card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-150 pb-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center">
            <UserCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Questions to Verify for Yourself
            </h3>
            <p className="text-xs text-slate-500">
              Personal household and balance-sheet checks before signing.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-150">
          {selfQuestions.map((q, idx) => {
            const isExpanded = expandedId === q.id;

            return (
              <div key={q.id} className="py-3.5 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div
                    onClick={() => onToggleVerified(q.id)}
                    className="flex items-start gap-3 cursor-pointer flex-1 group"
                  >
                    <button
                      id={`check-self-question-${q.id}`}
                      type="button"
                      className="mt-0.5 text-slate-400 group-hover:text-emerald-600 transition-colors"
                    >
                      {q.verifiedStatus ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-50" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300" />
                      )}
                    </button>
                    <div>
                      <p
                        className={`text-sm font-semibold leading-snug transition-colors ${
                          q.verifiedStatus
                            ? 'line-through text-slate-400 font-normal'
                            : 'text-slate-900 group-hover:text-emerald-950'
                        }`}
                      >
                        {idx + 1}. {q.question}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="text-slate-400 hover:text-slate-700 p-1 text-xs flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <span className="text-[11px] font-medium hidden sm:inline">
                      {isExpanded ? 'Hide' : 'Why check?'}
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="ml-8 p-3 rounded-lg bg-emerald-50/50 border border-emerald-200 text-xs text-slate-700 space-y-1">
                    <span className="font-bold text-emerald-900 text-[11px] block">
                      Household rationale:
                    </span>
                    <p>{q.whyItMatters}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Scenario Simulator"
        onNext={onNext}
        nextLabel="Generate Final Decision Brief"
      />
    </div>
  );
};

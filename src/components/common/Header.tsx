import React from 'react';
import { RotateCcw, Sparkles, ShieldAlert } from 'lucide-react';
import { StepId } from '../../types';

interface HeaderProps {
  currentStep: StepId;
  onSelectStep: (step: StepId) => void;
  onLoadDemo: () => void;
  onReset: () => void;
  isDemoMode: boolean;
}

const STEPS: { id: StepId; label: string; shortLabel: string }[] = [
  { id: 'offer', label: '1. Offer', shortLabel: 'Offer' },
  { id: 'terms', label: '2. Terms', shortLabel: 'Terms' },
  { id: 'context', label: '3. Context', shortLabel: 'Context' },
  { id: 'known_unknown', label: '4. Known/Unknown', shortLabel: 'Knowns' },
  { id: 'readiness', label: '5. Readiness', shortLabel: 'Readiness' },
  { id: 'risks', label: '6. Risks', shortLabel: 'Risks' },
  { id: 'simulator', label: '7. Scenarios', shortLabel: 'Simulator' },
  { id: 'verify', label: '8. Verify', shortLabel: 'Verify' },
  { id: 'brief', label: '9. Decision Brief', shortLabel: 'Brief' },
];

export const Header: React.FC<HeaderProps> = ({
  currentStep,
  onSelectStep,
  onLoadDemo,
  onReset,
  isDemoMode,
}) => {
  const currentStepIdx = STEPS.findIndex((s) => s.id === currentStep);
  const inFlow = currentStep !== 'landing' && currentStep !== 'scam';
  const progressPct = inFlow ? ((currentStepIdx + 1) / STEPS.length) * 100 : 0;

  return (
    <header id="main-header" className="glass sticky top-0 z-40 no-print">
      {/* Top Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tagline */}
          <div
            id="brand-logo"
            onClick={() => onSelectStep('landing')}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--ink)] text-white flex items-center justify-center font-bold tracking-tight text-lg group-hover:scale-105 transition-transform font-['Space_Grotesk']">
              N
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-[var(--ink)] font-['Space_Grotesk']">
                  NEEV
                </span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-accent-soft text-accent border border-[var(--border)] tracking-wider">
                  Decision Layer
                </span>
              </div>
              <p className="text-xs text-[var(--muted)] font-medium hidden sm:block">
                Your Financial Second Opinion
              </p>
            </div>
          </div>

          {/* Philosophy reminder */}
          <div className="hidden lg:flex items-center text-xs font-medium text-[var(--muted)] bg-white px-3 py-1.5 rounded-full border border-[var(--border)]">
            <span className="text-accent font-semibold mr-1">Principle:</span>
            Don't answer before understanding the decision.
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              id="btn-scam-check-header"
              onClick={() => onSelectStep('scam')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs border ${
                currentStep === 'scam'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white/70 text-rose-700 border-rose-200 hover:bg-rose-50'
              }`}
              title="Check a suspicious financial message"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Scam Check</span>
            </button>

            <button
              id="btn-load-demo-header"
              onClick={onLoadDemo}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all bg-white text-[var(--ink-soft)] border border-[var(--border-strong)] hover:bg-[var(--surface-2)]"
              title="Load Priya's Complete Demo Scenario"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span className="hidden sm:inline">Load Demo</span>
            </button>

            <button
              id="btn-reset-header"
              onClick={onReset}
              className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] border border-transparent transition-colors text-xs flex items-center gap-1"
              title="Reset Application"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stepper Navigation (Only shown inside the linear decision flow) */}
      {inFlow && (
        <div className="relative bg-white/60 border-t border-[var(--border)] overflow-x-auto py-2.5 px-4 sm:px-6 lg:px-8 scrollbar-none">
          {/* progress fill */}
          <div className="absolute left-0 bottom-0 h-0.5 bg-accent transition-all duration-500" style={{ width: `${progressPct}%` }} />
          <div className="max-w-7xl mx-auto flex items-center justify-between min-w-[720px] gap-1">
            {STEPS.map((step, idx) => {
              const isCurrent = step.id === currentStep;
              const isPast = currentStepIdx > idx;

              return (
                <React.Fragment key={step.id}>
                  <button
                    id={`nav-step-${step.id}`}
                    onClick={() => onSelectStep(step.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all whitespace-nowrap ${
                      isCurrent
                        ? 'bg-[var(--ink)] text-white font-semibold'
                        : isPast
                        ? 'text-[var(--ink-soft)] hover:bg-[var(--surface-2)]'
                        : 'text-[var(--faint)] hover:text-[var(--muted)]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold transition-colors ${
                        isCurrent
                          ? 'bg-white text-[var(--ink)]'
                          : isPast
                          ? 'bg-accent text-white'
                          : 'bg-[var(--surface-2)] text-[var(--faint)]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{step.shortLabel}</span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <div className={`flex-1 h-px min-w-3 ${isPast ? 'bg-accent/40' : 'bg-[var(--border)]'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

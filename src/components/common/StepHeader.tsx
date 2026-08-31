import React from 'react';

interface StepHeaderProps {
  step: string;
  title: string;
  subtitle: string;
  right?: React.ReactNode;
  /** kept for API compatibility; visual treatment is now uniform */
  accent?: 'emerald' | 'rose' | 'amber' | 'sky';
}

export const StepHeader: React.FC<StepHeaderProps> = ({ step, title, subtitle, right }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 animate-fade-up">
      <div className="space-y-3 max-w-2xl">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-accent-soft text-accent border border-[var(--border)]">
          {step}
        </div>
        <h2 className="text-3xl sm:text-[2.5rem] font-extrabold text-[var(--ink)] tracking-tight leading-[1.1] font-['Space_Grotesk']">
          {title}
        </h2>
        <p className="text-base text-[var(--ink-soft)] leading-relaxed">{subtitle}</p>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
};

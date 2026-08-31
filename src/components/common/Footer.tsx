import React from 'react';
import { ShieldCheck, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="main-footer" className="border-t border-slate-200 mt-16 text-slate-500 text-xs py-8 no-print bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Trust & Safety Disclaimer */}
        <div className="p-4 rounded-2xl panel border border-[var(--border)] flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--ink)] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-[var(--ink)] text-xs">
              Trust &amp; Analytical Decision Support Disclaimer
            </p>
            <p className="text-[var(--muted)] leading-relaxed text-[11px]">
              Neev provides educational and analytical decision support. It does not provide regulated financial advice, sell financial products, execute transactions, or guarantee investment outcomes. All scenario simulations and thresholds use transparent planning heuristics. Always verify contractual terms directly with official regulatory filings or licensed professionals.
            </p>
          </div>
        </div>

        {/* Bottom credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-[11px] text-[var(--faint)]">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[var(--ink)] font-['Space_Grotesk'] tracking-tight">NEEV</span>
            <span className="text-[var(--border-strong)]">—</span>
            <span>Your Financial Second Opinion</span>
          </div>
          <div className="flex items-center gap-1.5 text-[var(--muted)]">
            <Cpu className="w-3.5 h-3.5 text-accent" />
            Deterministic Decision Architecture • EUREKA Prototype
          </div>
        </div>
      </div>
    </footer>
  );
};

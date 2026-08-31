import React from 'react';
import { X, HelpCircle, Calculator, CheckCircle, AlertTriangle } from 'lucide-react';
import { WhyExplanation } from '../../types';

interface WhyModalProps {
  explanation: WhyExplanation | null;
  onClose: () => void;
}

export const WhyModal: React.FC<WhyModalProps> = ({ explanation, onClose }) => {
  if (!explanation) return null;

  return (
    <div
      id="modal-why-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        id="modal-why-content"
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 text-slate-900 animate-fade-up max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">{explanation.title}</h3>
              <p className="text-xs text-slate-500">Deterministic Mathematical Logic & Assumptions</p>
            </div>
          </div>
          <button
            id="btn-close-why-modal"
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-4 space-y-4 text-sm">
          {/* Result Card */}
          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider block">
                {explanation.metricLabel}
              </span>
              <span className="text-xl font-bold text-slate-900">{explanation.calculatedValue}</span>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200">
              {explanation.status}
            </span>
          </div>

          {/* Formula */}
          <div>
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1.5">
              Exact Formula Applied
            </span>
            <div className="p-2.5 bg-[var(--surface-2)] text-[var(--ink)] font-mono text-xs rounded-md border border-[var(--border)]">
              {explanation.formula}
            </div>
          </div>

          {/* Inputs Used */}
          <div>
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1.5">
              Inputs Used in this Calculation
            </span>
            <div className="space-y-1.5">
              {explanation.inputsUsed.map((input, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2 rounded bg-slate-50 text-xs border border-slate-150"
                >
                  <span className="text-slate-600 font-medium">{input.label}</span>
                  <div className="text-right">
                    <span className="font-semibold text-slate-900 block">{input.value}</span>
                    <span className="text-[10px] text-slate-400">Source: {input.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Threshold Explanation */}
          <div>
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1">
              Decision Rule / Threshold Logic
            </span>
            <p className="text-xs text-slate-600 whitespace-pre-line bg-amber-50/70 p-2.5 rounded border border-amber-200/60 text-slate-800">
              {explanation.thresholdExplanation}
            </p>
          </div>

          {/* Assumptions */}
          <div>
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1">
              Underlying Planning Assumptions
            </span>
            <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside">
              {explanation.assumptions.map((assump, idx) => (
                <li key={idx} className="leading-relaxed">
                  {assump}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Formula Engine: Pure TypeScript v1.0</span>
          <button
            id="btn-understand-why-modal"
            onClick={onClose}
            className="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

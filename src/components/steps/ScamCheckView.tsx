import React, { useState } from 'react';
import {
  ShieldAlert,
  ArrowLeft,
  Search,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ListChecks,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { ScamAnalysis } from '../../types';
import { analyzeMessageForScam } from '../../engine/scamCheck';

interface ScamCheckViewProps {
  onBack: () => void;
}

const SAMPLE_MESSAGE = `🎉 CONGRATULATIONS! You've been SELECTED for our exclusive investment plan.
Invest ₹5,000 today and get ₹15,000 in just 30 days — 100% GUARANTEED, risk-free!
Only 3 slots left, offer expires TODAY. Pay the ₹500 processing fee first to activate.
No paperwork, instant approval. DM me on WhatsApp and scan the QR code to pay now.`;

const SEVERITY_STYLES = {
  HIGH: { badge: 'bg-rose-100 text-rose-800 border-rose-200', label: 'High' },
  MEDIUM: { badge: 'bg-amber-100 text-amber-900 border-amber-200', label: 'Medium' },
  LOW: { badge: 'bg-slate-100 text-slate-700 border-slate-200', label: 'Low' },
} as const;

const VERDICT_STYLES = {
  HIGH_RISK: {
    ring: 'border-rose-300 bg-rose-50',
    text: 'text-rose-900',
    chip: 'bg-rose-600 text-white',
    bar: 'bg-rose-500',
    icon: <ShieldAlert className="w-6 h-6 text-rose-600" />,
    label: 'HIGH RISK',
  },
  CAUTION: {
    ring: 'border-amber-300 bg-amber-50',
    text: 'text-amber-900',
    chip: 'bg-amber-500 text-white',
    bar: 'bg-amber-500',
    icon: <AlertTriangle className="w-6 h-6 text-amber-600" />,
    label: 'CAUTION',
  },
  LOW_SIGNAL: {
    ring: 'border-emerald-300 bg-emerald-50',
    text: 'text-emerald-900',
    chip: 'bg-emerald-600 text-white',
    bar: 'bg-emerald-500',
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    label: 'LOW SIGNAL',
  },
} as const;

export const ScamCheckView: React.FC<ScamCheckViewProps> = ({ onBack }) => {
  const [message, setMessage] = useState<string>(SAMPLE_MESSAGE);
  const [analysis, setAnalysis] = useState<ScamAnalysis | null>(null);

  const handleAnalyze = () => {
    setAnalysis(analyzeMessageForScam(message));
  };

  const detectedSignals = analysis?.signals.filter((s) => s.detected) ?? [];
  const clearSignals = analysis?.signals.filter((s) => !s.detected) ?? [];

  return (
    <div id="view-scam-check" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      {/* Header */}
      <div className="space-y-3">
        <button
          onClick={onBack}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </button>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Supporting Module</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Scam &amp; Pressure Check
        </h2>
        <p className="text-base text-slate-600 max-w-2xl">
          Paste a suspicious financial message — a WhatsApp forward, SMS, or "investment
          opportunity". Neev flags the manipulation and fraud signals, explains{' '}
          <em>why</em> each one is risky, and gives you a verification checklist. It teaches
          the pattern, not just a yes/no answer.
        </p>
      </div>

      {/* Input */}
      <div className="card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <label
            htmlFor="scam-textarea"
            className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
          >
            Suspicious message
          </label>
          <button
            onClick={() => setMessage(SAMPLE_MESSAGE)}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load sample scam message</span>
          </button>
        </div>
        <textarea
          id="scam-textarea"
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste the message you received here..."
          className="w-full p-4 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Analysis runs locally with transparent rules — your text is not sent anywhere.
          </span>
          <button
            id="btn-analyze-scam"
            onClick={handleAnalyze}
            className="btn-primary px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Check this message</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Verdict banner */}
          <div
            className={`rounded-2xl p-6 border-2 ${VERDICT_STYLES[analysis.verdict].ring} space-y-4`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {VERDICT_STYLES[analysis.verdict].icon}
                <div>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${VERDICT_STYLES[analysis.verdict].chip}`}
                  >
                    {VERDICT_STYLES[analysis.verdict].label}
                  </span>
                  <h3 className={`text-lg font-bold mt-1 ${VERDICT_STYLES[analysis.verdict].text}`}>
                    {analysis.headline}
                  </h3>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                  Risk score
                </span>
                <span className={`text-3xl font-extrabold ${VERDICT_STYLES[analysis.verdict].text}`}>
                  {analysis.riskScore}
                  <span className="text-base font-bold text-slate-400">/100</span>
                </span>
              </div>
            </div>

            {/* Risk bar */}
            <div className="w-full h-2 rounded-full bg-white/70 overflow-hidden">
              <div
                className={`h-full rounded-full ${VERDICT_STYLES[analysis.verdict].bar} transition-all`}
                style={{ width: `${analysis.riskScore}%` }}
              />
            </div>

            <p className={`text-sm leading-relaxed ${VERDICT_STYLES[analysis.verdict].text}`}>
              {analysis.summary}
            </p>
          </div>

          {/* Detected signals */}
          {detectedSignals.length > 0 && (
            <div className="card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-150 pb-3">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Signals detected ({detectedSignals.length})
                </span>
              </div>
              <div className="space-y-3">
                {detectedSignals.map((sig) => (
                  <div
                    key={sig.id}
                    className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span className="font-bold text-slate-900 text-sm">{sig.label}</span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border ${SEVERITY_STYLES[sig.severity].badge}`}
                      >
                        {SEVERITY_STYLES[sig.severity].label} severity
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Why it's risky:</strong> {sig.whyRisky}
                    </p>
                    {sig.evidence !== '—' && (
                      <p className="text-xs text-rose-800 bg-rose-100/60 rounded-md px-2.5 py-1.5 font-mono">
                        Matched in message: "{sig.evidence}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clear signals */}
          {clearSignals.length > 0 && (
            <div className="card rounded-2xl p-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Not detected in this message
              </span>
              <div className="flex flex-wrap gap-2">
                {clearSignals.map((sig) => (
                  <span
                    key={sig.id}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-full px-3 py-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {sig.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Verification checklist */}
          <div className="panel-accent rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-accent" />
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Verification checklist — do this before acting
              </span>
            </div>
            <ul className="space-y-2.5">
              {analysis.verificationChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[var(--ink-soft)]">
                  <span className="w-5 h-5 rounded-full bg-accent-soft border border-[var(--border)] text-accent text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-[var(--muted)] text-center">
            Neev flags patterns for your awareness — it is not a legal or law-enforcement
            determination. When in doubt, do not pay, and verify through official channels.
          </p>
        </div>
      )}
    </div>
  );
};

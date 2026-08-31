import React from 'react';
import { Lock } from 'lucide-react';
import { UserFinancialContext } from '../../types';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface FinancialContextViewProps {
  context: UserFinancialContext;
  onChange: (updated: UserFinancialContext) => void;
  onNext: () => void;
  onBack: () => void;
}

export const FinancialContextView: React.FC<FinancialContextViewProps> = ({
  context,
  onChange,
  onNext,
  onBack,
}) => {
  const handleNumChange = (field: keyof UserFinancialContext, value: string) => {
    const parsed = parseFloat(value.replace(/,/g, ''));
    onChange({
      ...context,
      [field]: isNaN(parsed) ? 0 : parsed,
    });
  };

  return (
    <div id="view-financial-context" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      <StepHeader
        step="Step 3 of 8"
        title="Now let's understand your situation"
        subtitle="Neev needs only the information relevant to this decision. Every parameter is editable."
      />

      {/* Persona Callout */}
      {context.personaName && (
        <div className="panel-accent rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--ink)] text-white flex items-center justify-center font-bold text-sm">
              PS
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--ink)]">{context.personaName} <span className="font-medium text-[var(--muted)]">(Demo Persona)</span></h3>
              <p className="text-xs text-[var(--muted)]">
                {context.occupation} • Age {context.age} • 1 Dependent Child
              </p>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-accent bg-accent-soft px-3 py-1 rounded-full border border-[var(--border)]">
            Preloaded Scenario
          </span>
        </div>
      )}

      {/* Main Form Cards */}
      <div className="card rounded-2xl p-6 sm:p-8 space-y-6">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-150 pb-3">
          Cash Flow & Savings Parameters
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Monthly Take-home Income */}
          <div className="space-y-1.5">
            <label htmlFor="input-income" className="block text-xs font-bold text-slate-700">
              Monthly Take-home Income (₹)
            </label>
            <input
              id="input-income"
              type="number"
              value={context.monthlyIncome}
              onChange={(e) => handleNumChange('monthlyIncome', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
            <span className="text-[11px] text-slate-500">Net cash available each month</span>
          </div>

          {/* Monthly Essential Expenses */}
          <div className="space-y-1.5">
            <label htmlFor="input-expenses" className="block text-xs font-bold text-slate-700">
              Monthly Essential Expenses (₹)
            </label>
            <input
              id="input-expenses"
              type="number"
              value={context.monthlyExpenses}
              onChange={(e) => handleNumChange('monthlyExpenses', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
            <span className="text-[11px] text-slate-500">Rent, groceries, child costs, utilities</span>
          </div>

          {/* Current Liquid Savings */}
          <div className="space-y-1.5">
            <label htmlFor="input-savings" className="block text-xs font-bold text-slate-700">
              Current Liquid Savings (₹)
            </label>
            <input
              id="input-savings"
              type="number"
              value={context.currentSavings}
              onChange={(e) => handleNumChange('currentSavings', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
            <span className="text-[11px] text-slate-500">Accessible bank balances or cash in hand</span>
          </div>

          {/* Outstanding Debt */}
          <div className="space-y-1.5">
            <label htmlFor="input-debt" className="block text-xs font-bold text-slate-700">
              Outstanding Debt (₹)
            </label>
            <input
              id="input-debt"
              type="number"
              value={context.outstandingDebt}
              onChange={(e) => handleNumChange('outstandingDebt', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
            <span className="text-[11px] text-slate-500">Microfinance, local credit, or informal loans</span>
          </div>

          {/* Debt Interest Rate (DELIBERATELY UNKNOWN) */}
          <div className="space-y-1.5 sm:col-span-2 p-4 rounded-xl bg-amber-50/70 border border-amber-200">
            <div className="flex items-center justify-between">
              <label htmlFor="input-debt-rate" className="block text-xs font-bold text-amber-900">
                Debt Interest Rate (% p.a.)
              </label>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-200">
                Decision-Critical Unknown
              </span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <input
                id="input-debt-rate"
                type="text"
                value={context.debtInterestRate === null ? 'UNKNOWN (Unverified)' : `${context.debtInterestRate}%`}
                readOnly
                className="w-1/2 px-4 py-2 rounded-lg border border-amber-300 bg-white text-sm font-bold text-rose-700 cursor-not-allowed"
              />
              <div className="text-xs text-amber-800">
                Left unverified deliberately to demonstrate how missing loan cost alters decision readiness.
              </div>
            </div>
          </div>
        </div>

        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-150 pt-4 pb-3">
          Resilience & Protection Factors
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Income Stability */}
          <div className="space-y-1.5">
            <label htmlFor="select-stability" className="block text-xs font-bold text-slate-700">
              Income Stability
            </label>
            <select
              id="select-stability"
              value={context.incomeStability}
              onChange={(e) =>
                onChange({
                  ...context,
                  incomeStability: e.target.value as 'Low' | 'Moderate' | 'High',
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-slate-900 bg-white"
            >
              <option value="Low">Low (Highly Variable)</option>
              <option value="Moderate">Moderate (Self-employed)</option>
              <option value="High">High (Fixed Salaried)</option>
            </select>
          </div>

          {/* Health Insurance */}
          <div className="space-y-1.5">
            <label htmlFor="select-insurance" className="block text-xs font-bold text-slate-700">
              Health Insurance
            </label>
            <select
              id="select-insurance"
              value={context.healthInsurance}
              onChange={(e) =>
                onChange({
                  ...context,
                  healthInsurance: e.target.value as any,
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-slate-900 bg-white"
            >
              <option value="None">None (Uninsured)</option>
              <option value="Individual">Individual Policy</option>
              <option value="Family Floater">Family Floater</option>
              <option value="Employer Provided">Government / Employer</option>
            </select>
          </div>

          {/* Dependents */}
          <div className="space-y-1.5">
            <label htmlFor="input-dependents" className="block text-xs font-bold text-slate-700">
              Number of Dependents
            </label>
            <input
              id="input-dependents"
              type="number"
              min="0"
              value={context.dependents}
              onChange={(e) => handleNumChange('dependents', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="p-3.5 bg-slate-100 rounded-xl flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-slate-500 shrink-0" />
          <span>Only decision-relevant information is used in this analysis.</span>
        </div>
        <span className="text-[11px] text-slate-400">Zero ad-tracking</span>
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Extracted Terms"
        onNext={onNext}
        nextLabel="What do we actually know?"
      />
    </div>
  );
};

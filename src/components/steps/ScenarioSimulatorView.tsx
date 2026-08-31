import React from 'react';
import { Sliders, RotateCcw, Sparkles } from 'lucide-react';
import {
  FinancialOffer,
  UserFinancialContext,
  SimulationState,
  WhyExplanation,
} from '../../types';
import {
  calculateMetrics,
  formatINR,
  getMetricExplanation,
} from '../../engine/calculations';
import {
  generateWhatChangedNarrative,
  generateDynamicScenarios,
} from '../../engine/scenarios';
import { evaluateDecisionReadiness } from '../../engine/readiness';
import { Badge } from '../common/Badge';
import { StepHeader } from '../common/StepHeader';
import { StepNav } from '../common/StepNav';

interface ScenarioSimulatorViewProps {
  offer: FinancialOffer;
  user: UserFinancialContext;
  simulation: SimulationState;
  onSimulationChange: (updated: SimulationState) => void;
  onResetSimulation: () => void;
  onNext: () => void;
  onBack: () => void;
  onOpenWhy: (explanation: WhyExplanation) => void;
}

export const ScenarioSimulatorView: React.FC<ScenarioSimulatorViewProps> = ({
  offer,
  user,
  simulation,
  onSimulationChange,
  onResetSimulation,
  onNext,
  onBack,
  onOpenWhy,
}) => {
  // Deterministic metrics computed live for current simulation
  const metrics = calculateMetrics(
    simulation.monthlyIncome,
    user.monthlyExpenses,
    simulation.currentSavings,
    simulation.monthlyPremium
  );

  const readiness = evaluateDecisionReadiness(
    offer,
    { ...user, monthlyIncome: simulation.monthlyIncome, currentSavings: simulation.currentSavings },
    simulation.debtInterestRate
  );

  const narrativeChanges = generateWhatChangedNarrative(user, offer, simulation);
  const scenarioOptions = generateDynamicScenarios(user, offer, simulation, metrics);

  // Preset Scenario Handlers
  const applyPreset = (preset: 'baseline' | 'emergency_first' | 'high_debt' | 'higher_income') => {
    switch (preset) {
      case 'baseline':
        onResetSimulation();
        break;
      case 'emergency_first':
        onSimulationChange({
          ...simulation,
          currentSavings: 25000,
          monthlyPremium: 1000,
        });
        break;
      case 'high_debt':
        onSimulationChange({
          ...simulation,
          debtInterestRate: 24,
        });
        break;
      case 'higher_income':
        onSimulationChange({
          ...simulation,
          monthlyIncome: 25000,
        });
        break;
    }
  };

  return (
    <div id="view-scenario-simulator" className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10 animate-fade-up">
      <StepHeader
        step="Step 7 of 8 • Interactive Simulator"
        title="What changes my decision?"
        subtitle="Financial decisions are conditional. Change an important assumption and watch how the trade-offs move."
        right={
          <button
            id="btn-reset-simulation"
            onClick={onResetSimulation}
            className="btn-ghost px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Baseline</span>
          </button>
        }
      />

      {/* Quick Test Preset Buttons */}
      <div className="bg-slate-100/80 p-3 rounded-2xl flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-600 px-2 uppercase tracking-wider text-[10px]">
          Quick Presets:
        </span>
        <button
          id="preset-baseline"
          onClick={() => applyPreset('baseline')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
        >
          Baseline Priya (₹15k inc, ₹3k sav)
        </button>
        <button
          id="preset-high-debt"
          onClick={() => applyPreset('high_debt')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
        >
          High-Cost Debt (24% APR)
        </button>
        <button
          id="preset-emergency-first"
          onClick={() => applyPreset('emergency_first')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
        >
          Resilience Buffer (₹25k savings)
        </button>
        <button
          id="preset-higher-income"
          onClick={() => applyPreset('higher_income')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
        >
          Higher Income (₹25k/mo)
        </button>
      </div>

      {/* Interactive Sliders Panel */}
      <div className="card rounded-2xl p-6 sm:p-8 space-y-6">
        <h3 className="text-sm font-bold text-[var(--ink)] uppercase tracking-wider border-b border-[var(--border)] pb-3 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-accent" />
          <span>Interactive Variable Controls</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Slider 1: Monthly Premium */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">Monthly Plan Premium</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                {formatINR(simulation.monthlyPremium)}
              </span>
            </div>
            <input
              id="slider-premium"
              type="range"
              min="500"
              max="5000"
              step="250"
              value={simulation.monthlyPremium}
              onChange={(e) =>
                onSimulationChange({
                  ...simulation,
                  monthlyPremium: parseInt(e.target.value, 10),
                })
              }
              className="w-full cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>₹500/mo</span>
              <span>Baseline: ₹2,500</span>
              <span>₹5,000/mo</span>
            </div>
          </div>

          {/* Slider 2: Current Liquid Savings */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">Current Liquid Savings</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                {formatINR(simulation.currentSavings)}
              </span>
            </div>
            <input
              id="slider-savings"
              type="range"
              min="0"
              max="50000"
              step="1000"
              value={simulation.currentSavings}
              onChange={(e) =>
                onSimulationChange({
                  ...simulation,
                  currentSavings: parseInt(e.target.value, 10),
                })
              }
              className="w-full cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>₹0</span>
              <span>Baseline: ₹3,000</span>
              <span>₹50,000 (Target: ₹33k)</span>
            </div>
          </div>

          {/* Slider 3: Monthly Take-home Income */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">Monthly Take-home Income</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                {formatINR(simulation.monthlyIncome)}
              </span>
            </div>
            <input
              id="slider-income"
              type="range"
              min="10000"
              max="30000"
              step="1000"
              value={simulation.monthlyIncome}
              onChange={(e) =>
                onSimulationChange({
                  ...simulation,
                  monthlyIncome: parseInt(e.target.value, 10),
                })
              }
              className="w-full cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>₹10,000</span>
              <span>Baseline: ₹15,000</span>
              <span>₹30,000</span>
            </div>
          </div>

          {/* Slider 4: Debt Interest Rate (Toggle between Unknown vs Rate) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">Debt Interest Rate (₹30k loan)</span>
              <span className="text-base font-extrabold font-mono text-rose-700">
                {simulation.debtInterestRate === null
                  ? 'UNKNOWN'
                  : `${simulation.debtInterestRate}% p.a.`}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <input
                id="slider-debt-rate"
                type="range"
                min="8"
                max="36"
                step="1"
                disabled={simulation.debtInterestRate === null}
                value={simulation.debtInterestRate || 18}
                onChange={(e) =>
                  onSimulationChange({
                    ...simulation,
                    debtInterestRate: parseInt(e.target.value, 10),
                  })
                }
                className={`w-full accent-rose-600 cursor-pointer ${
                  simulation.debtInterestRate === null ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              />

              <button
                id="toggle-unknown-debt-rate"
                onClick={() =>
                  onSimulationChange({
                    ...simulation,
                    debtInterestRate: simulation.debtInterestRate === null ? 24 : null,
                  })
                }
                className={`px-3 py-1 text-xs rounded-md font-semibold border shrink-0 transition-colors ${
                  simulation.debtInterestRate === null
                    ? 'bg-rose-50 text-rose-900 border-rose-300'
                    : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                }`}
              >
                {simulation.debtInterestRate === null ? 'Set Rate (24%)' : 'Set UNKNOWN'}
              </button>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>8% (Bank loan)</span>
              <span>18% (Credit)</span>
              <span>36% (Informal/MFI)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Calculated Metric Cards Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="card card-lift p-4 rounded-xl space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Premium Burden</span>
            <button
              onClick={() =>
                onOpenWhy(
                  getMetricExplanation(
                    'premiumBurden',
                    simulation.monthlyIncome,
                    user.monthlyExpenses,
                    simulation.currentSavings,
                    simulation.monthlyPremium
                  )
                )
              }
              className="text-accent text-[10px] font-bold underline"
            >
              Why?
            </button>
          </div>
          <span className="text-xl font-extrabold text-slate-900 font-mono block">
            {metrics.premiumBurdenPercent.toFixed(1)}%
          </span>
          <Badge
            status={
              metrics.premiumBurdenLevel === 'HIGH'
                ? 'HIGH_CONCERN'
                : metrics.premiumBurdenLevel === 'MODERATE'
                ? 'MODERATE_PRESSURE'
                : 'STABLE'
            }
            label={metrics.premiumBurdenLevel}
            size="sm"
          />
        </div>

        {/* Metric 2 */}
        <div className="card card-lift p-4 rounded-xl space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Remaining Buffer</span>
            <button
              onClick={() =>
                onOpenWhy(
                  getMetricExplanation(
                    'remainingCashFlow',
                    simulation.monthlyIncome,
                    user.monthlyExpenses,
                    simulation.currentSavings,
                    simulation.monthlyPremium
                  )
                )
              }
              className="text-accent text-[10px] font-bold underline"
            >
              Why?
            </button>
          </div>
          <span className="text-xl font-extrabold text-slate-900 font-mono block">
            {formatINR(metrics.remainingCashFlow)}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">After all commitments</span>
        </div>

        {/* Metric 3 */}
        <div className="card card-lift p-4 rounded-xl space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Savings Runway</span>
            <button
              onClick={() =>
                onOpenWhy(
                  getMetricExplanation(
                    'savingsCoverage',
                    simulation.monthlyIncome,
                    user.monthlyExpenses,
                    simulation.currentSavings,
                    simulation.monthlyPremium
                  )
                )
              }
              className="text-accent text-[10px] font-bold underline"
            >
              Why?
            </button>
          </div>
          <span className="text-xl font-extrabold text-slate-900 font-mono block">
            {metrics.savingsCoverageMonths.toFixed(2)} mo
          </span>
          <Badge
            status={
              metrics.savingsCoverageLevel === 'HIGH_CONCERN'
                ? 'HIGH_CONCERN'
                : metrics.savingsCoverageLevel === 'MODERATE'
                ? 'MODERATE_PRESSURE'
                : 'STABLE'
            }
            label={metrics.savingsCoverageLevel === 'HIGH_CONCERN' ? 'VULNERABLE' : 'BUFFERED'}
            size="sm"
          />
        </div>

        {/* Metric 4 */}
        <div className="card card-lift p-4 rounded-xl space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Emergency Gap</span>
            <button
              onClick={() =>
                onOpenWhy(
                  getMetricExplanation(
                    'emergencyGap',
                    simulation.monthlyIncome,
                    user.monthlyExpenses,
                    simulation.currentSavings,
                    simulation.monthlyPremium
                  )
                )
              }
              className="text-accent text-[10px] font-bold underline"
            >
              Why?
            </button>
          </div>
          <span className="text-xl font-extrabold text-slate-900 font-mono block">
            {formatINR(metrics.emergencyBufferGap)}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">to reach 3mo safety</span>
        </div>
      </div>

      {/* "What Changed?" Dynamic Narrative Box */}
      <div className="panel-accent rounded-2xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>What changed in this scenario?</span>
        </div>

        <div className="space-y-3">
          {narrativeChanges.map((change, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border text-xs leading-relaxed bg-white ${
                change.type === 'improved'
                  ? 'border-emerald-200'
                  : change.type === 'alert'
                  ? 'border-rose-200'
                  : change.type === 'warning'
                  ? 'border-amber-200'
                  : 'border-[var(--border)]'
              }`}
            >
              <span className={`font-bold block mb-1 text-sm ${
                change.type === 'improved'
                  ? 'text-emerald-700'
                  : change.type === 'alert'
                  ? 'text-rose-700'
                  : change.type === 'warning'
                  ? 'text-amber-700'
                  : 'text-[var(--ink)]'
              }`}>{change.title}</span>
              <p className="text-[var(--ink-soft)]">{change.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scenario Comparison Cards: Option A vs Option B vs Option C */}
      <div className="space-y-4 pt-2">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-slate-900">
            Evaluating Alternative Pathways
          </h3>
          <p className="text-xs text-slate-500">
            Neev avoids forced binary 'buy/don't buy' verdicts. Compare the economic trade-offs under current assumptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scenarioOptions.map((opt, i) => (
            <div
              key={opt.id}
              className={`card card-lift rounded-2xl p-5 flex flex-col justify-between space-y-4 animate-fade-up delay-${Math.min(i + 1, 5)}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold w-7 h-7 rounded-lg bg-[var(--ink)] text-white flex items-center justify-center">
                    {opt.id}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">
                    Trade-off Pathway
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 leading-snug">{opt.title}</h4>
                <p className="text-xs text-slate-600 italic">{opt.tagline}</p>

                <div className="space-y-2 pt-2 text-xs border-t border-slate-100">
                  <div>
                    <span className="font-bold text-emerald-800 block text-[11px]">Core Potential Benefit:</span>
                    <p className="text-slate-600">{opt.potentialBenefit}</p>
                  </div>

                  <div>
                    <span className="font-bold text-rose-800 block text-[11px]">Key Vulnerability:</span>
                    <p className="text-slate-600">{opt.risks[0]}</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <span className="font-bold text-slate-800 block text-[11px]">When is this attractive?</span>
                <p className="text-slate-600 leading-relaxed text-[11px]">{opt.tradeoffCondition}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <StepNav
        onBack={onBack}
        backLabel="Back to Risk Analysis"
        onNext={onNext}
        nextLabel="Questions to ask before committing"
      />
    </div>
  );
};

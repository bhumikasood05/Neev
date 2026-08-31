import {
  SimulationState,
  DeterministicMetrics,
  ScenarioOption,
  UserFinancialContext,
  FinancialOffer,
} from '../types';
import { calculateMetrics, formatINR } from './calculations';

export interface ScenarioNarrativeChange {
  title: string;
  description: string;
  type: 'neutral' | 'improved' | 'warning' | 'alert';
}

/**
 * Generate dynamic "What Changed?" narrative based on baseline vs simulated values
 */
export function generateWhatChangedNarrative(
  baselineUser: UserFinancialContext,
  baselineOffer: FinancialOffer,
  sim: SimulationState
): ScenarioNarrativeChange[] {
  const changes: ScenarioNarrativeChange[] = [];

  const baselineMetrics = calculateMetrics(
    baselineUser.monthlyIncome,
    baselineUser.monthlyExpenses,
    baselineUser.currentSavings,
    baselineOffer.monthlyPremium
  );

  const simMetrics = calculateMetrics(
    sim.monthlyIncome,
    baselineUser.monthlyExpenses,
    sim.currentSavings,
    sim.monthlyPremium
  );

  // 1. Check Premium changes
  if (sim.monthlyPremium !== baselineOffer.monthlyPremium) {
    const diff = sim.monthlyPremium - baselineOffer.monthlyPremium;
    const burdenDiff = simMetrics.premiumBurdenPercent - baselineMetrics.premiumBurdenPercent;

    if (diff > 0) {
      changes.push({
        title: 'Increased Premium Burden',
        description: `Increasing premium from ${formatINR(baselineOffer.monthlyPremium)} to ${formatINR(sim.monthlyPremium)} raises your income burden from ${baselineMetrics.premiumBurdenPercent.toFixed(1)}% to ${simMetrics.premiumBurdenPercent.toFixed(1)}% (+${burdenDiff.toFixed(1)}%), shrinking your remaining monthly cash buffer from ${formatINR(baselineMetrics.remainingCashFlow)} to ${formatINR(simMetrics.remainingCashFlow)}.`,
        type: 'alert',
      });
    } else {
      changes.push({
        title: 'Reduced Commitment Pressure',
        description: `Lowering the monthly premium from ${formatINR(baselineOffer.monthlyPremium)} to ${formatINR(sim.monthlyPremium)} drops your premium burden to ${simMetrics.premiumBurdenPercent.toFixed(1)}%, expanding your monthly safety buffer to ${formatINR(simMetrics.remainingCashFlow)}.`,
        type: 'improved',
      });
    }
  }

  // 2. Check Savings changes
  if (sim.currentSavings !== baselineUser.currentSavings) {
    const savingsDiff = sim.currentSavings - baselineUser.currentSavings;
    if (savingsDiff > 0) {
      changes.push({
        title: 'Enhanced Emergency Cushion',
        description: `Increasing available savings from ${formatINR(baselineUser.currentSavings)} to ${formatINR(sim.currentSavings)} elevates your liquid survival runway from ${(baselineMetrics.savingsCoverageMonths).toFixed(1)} months to ${(simMetrics.savingsCoverageMonths).toFixed(1)} months of essential living costs.`,
        type: 'improved',
      });
    } else {
      changes.push({
        title: 'Drained Liquidity Reserve',
        description: `Reducing savings to ${formatINR(sim.currentSavings)} leaves you with virtually zero cushion for urgent unexpected expenses or income disruptions.`,
        type: 'alert',
      });
    }
  }

  // 3. Check Income changes
  if (sim.monthlyIncome !== baselineUser.monthlyIncome) {
    const incomeDiff = sim.monthlyIncome - baselineUser.monthlyIncome;
    if (incomeDiff > 0) {
      changes.push({
        title: 'Higher Disposable Surplus',
        description: `Monthly take-home income increase to ${formatINR(sim.monthlyIncome)} lowers the plan's relative income burden to ${simMetrics.premiumBurdenPercent.toFixed(1)}% and boosts net surplus to ${formatINR(simMetrics.monthlySurplus)}.`,
        type: 'improved',
      });
    } else {
      changes.push({
        title: 'Tighter Income Constraints',
        description: `Lower income of ${formatINR(sim.monthlyIncome)} increases premium burden to ${simMetrics.premiumBurdenPercent.toFixed(1)}%, putting severe stress on non-discretionary expenses.`,
        type: 'alert',
      });
    }
  }

  // 4. Check Debt Interest Rate changes
  if (sim.debtInterestRate !== baselineUser.debtInterestRate) {
    if (sim.debtInterestRate !== null) {
      if (sim.debtInterestRate >= 18) {
        changes.push({
          title: 'High-Cost Debt Dominance',
          description: `With a confirmed debt interest rate of ${sim.debtInterestRate}% p.a., allocating surplus cash to debt payoff provides a guaranteed, risk-free ${sim.debtInterestRate}% return, clearly surpassing the illustrative 10% non-guaranteed plan yield.`,
          type: 'alert',
        });
      } else if (sim.debtInterestRate >= 10) {
        changes.push({
          title: 'Moderate Debt Cost Trade-off',
          description: `At ${sim.debtInterestRate}% p.a. interest, debt repayment and long-term savings offer comparable financial utility, but debt clearance offers 100% certainty versus market/bonus uncertainty.`,
          type: 'warning',
        });
      } else {
        changes.push({
          title: 'Low-Cost Debt Scenario',
          description: `At ${sim.debtInterestRate}% p.a. interest, the cost of debt is relatively low, making a split approach between building emergency savings and disciplined investing more viable once liquidity is secured.`,
          type: 'neutral',
        });
      }
    }
  }

  if (changes.length === 0) {
    changes.push({
      title: 'Baseline Scenario Active',
      description: 'Move any slider below to simulate alternative income, premium, savings, or debt interest rates in real time.',
      type: 'neutral',
    });
  }

  return changes;
}

/**
 * Generate dynamically tuned Scenario Comparison cards based on current simulation state
 */
export function generateDynamicScenarios(
  user: UserFinancialContext,
  offer: FinancialOffer,
  sim: SimulationState,
  metrics: DeterministicMetrics
): ScenarioOption[] {
  const effectiveDebtRate = sim.debtInterestRate !== null ? sim.debtInterestRate : user.debtInterestRate;

  const optionA: ScenarioOption = {
    id: 'A',
    title: 'Option A: Commit to the 15-Year Plan',
    tagline: `Invest ${formatINR(sim.monthlyPremium)}/month for 10 years towards the illustrative ${formatINR(offer.claimedMaturity)} target`,
    potentialBenefit: `Creates a structured long-term savings habit with integrated insurance cover for 15 years.`,
    cashFlowImpact: `Consumes ${metrics.premiumBurdenPercent.toFixed(1)}% of income; leaves ${formatINR(metrics.remainingCashFlow)} monthly cushion.`,
    majorUnknowns: [
      'Actual guaranteed sum assured',
      'Surrender penalties during years 1–3',
      'Admin & distribution fee drag',
    ],
    risks: [
      `High lapse risk if freelance income fluctuates (${metrics.savingsCoverageMonths < 1 ? 'Emergency savings are critically low' : 'Savings buffer is modest'}).`,
      'Early surrender causes heavy capital forfeiture.',
    ],
    tradeoffCondition:
      metrics.savingsCoverageMonths >= 3 && (effectiveDebtRate === null || effectiveDebtRate < 10)
        ? 'More viable now because emergency savings buffer is healthy and debt cost is moderate.'
        : 'High financial risk under current baseline due to insufficient emergency reserves and unverified debt cost.',
  };

  const optionB: ScenarioOption = {
    id: 'B',
    title: 'Option B: Prioritize Liquid Emergency Reserves',
    tagline: `Direct surplus into flexible bank/recurring deposits until reaching ${formatINR(metrics.emergencyBufferTarget)}`,
    potentialBenefit:
      'Establishes an essential shock-absorber for Priya and her child; prevents distress borrowing during medical or business emergencies.',
    cashFlowImpact: `Retains full ${formatINR(metrics.monthlySurplus)} unallocated surplus each month with instant 24/7 liquidity.`,
    majorUnknowns: ['Requires strict personal discipline to avoid spending the liquid surplus'],
    risks: ['Bank savings return (~6%–7%) is lower than high-performing equity over 15 years, but risk is near-zero.'],
    tradeoffCondition:
      metrics.savingsCoverageMonths < 3
        ? 'Top strategic priority until at least 2–3 months of living expenses (₹22,000–₹33,000) are securely banked.'
        : 'Emergency reserves already sufficient; can transition surplus toward targeted investments.',
  };

  const debtRateStr = effectiveDebtRate !== null ? `${effectiveDebtRate}% p.a.` : 'Unknown';
  const optionC: ScenarioOption = {
    id: 'C',
    title: 'Option C: Accelerate Debt Elimination',
    tagline: `Channel ${formatINR(Math.min(metrics.monthlySurplus, 4000))}/month to extinguish the ${formatINR(user.outstandingDebt)} loan in ~8–10 months`,
    potentialBenefit: `Delivers a 100% guaranteed, tax-free financial return equal to the loan interest rate (${debtRateStr}) and frees up cash flow permanently.`,
    cashFlowImpact: `Temporary allocation of monthly surplus for 8–10 months, after which monthly cash flow increases permanently.`,
    majorUnknowns: [effectiveDebtRate === null ? 'Exact loan interest rate must be verified first' : 'None (Debt rate is confirmed)'],
    risks: ['Temporarily delays start of long-term wealth compounding by 8–10 months.'],
    tradeoffCondition:
      effectiveDebtRate !== null && effectiveDebtRate >= 12
        ? `Mathematically superior choice: Clearing a ${effectiveDebtRate}% loan beats an illustrative ~10% gross investment every time.`
        : 'High priority if the outstanding loan is from informal moneylenders or microfinance.',
  };

  return [optionA, optionB, optionC];
}

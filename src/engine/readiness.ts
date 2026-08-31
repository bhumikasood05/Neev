import {
  FinancialOffer,
  UserFinancialContext,
  ReadinessAssessment,
  RiskAssessmentItem,
  DeterministicMetrics,
} from '../types';
import { calculateMetrics, formatINR } from './calculations';

/**
 * Evaluate Decision Readiness deterministically based on data completeness and risk factors.
 */
export function evaluateDecisionReadiness(
  offer: FinancialOffer,
  user: UserFinancialContext,
  simulationDebtRate: number | null
): ReadinessAssessment {
  const metrics = calculateMetrics(
    user.monthlyIncome,
    user.monthlyExpenses,
    user.currentSavings,
    offer.monthlyPremium
  );

  const whyPartialReasons: string[] = [];
  const improvementActions: string[] = [];

  // Check 1: Debt interest rate known vs unknown
  const effectiveDebtRate = simulationDebtRate !== null ? simulationDebtRate : user.debtInterestRate;
  if (user.outstandingDebt > 0 && effectiveDebtRate === null) {
    whyPartialReasons.push(`Your existing ₹${formatINR(user.outstandingDebt).replace('₹', '')} debt interest rate is unknown.`);
    improvementActions.push('Verify the exact APR/interest rate and monthly EMI on your existing debt.');
  }

  // Check 2: Guaranteed maturity value
  if (offer.guaranteedMaturity === null) {
    whyPartialReasons.push('The offer does not specify what portion of the maturity value is guaranteed vs illustrative.');
    improvementActions.push('Demand the official signed Benefit Illustration table showing mandatory 4% & 8% columns.');
  }

  // Check 3: Surrender / early exit schedule
  if (offer.surrenderValueSchedule === null) {
    whyPartialReasons.push('Surrender value schedule and early-exit penalties are missing from the offer brochure.');
    improvementActions.push('Request the guaranteed and special surrender value chart for policy years 1 through 10.');
  }

  // Check 4: Emergency buffer adequacy
  if (metrics.savingsCoverageMonths < 1.0) {
    whyPartialReasons.push(`Liquid emergency savings cover only ${(metrics.savingsCoverageMonths * 30).toFixed(0)} days of living expenses (₹${formatINR(user.currentSavings).replace('₹', '')} vs ₹${formatINR(metrics.emergencyBufferTarget).replace('₹', '')} benchmark).`);
    improvementActions.push('Build at least 1–3 months of emergency buffer before locking savings into a 15-year commitment.');
  }

  // Check 5: Fees & charges transparency
  if (offer.feesAndCharges === null) {
    whyPartialReasons.push('Admin charges, premium allocation deductions, and mortality charges are undisclosed.');
    improvementActions.push('Confirm all upfront and recurring policy deductions with the insurer.');
  }

  // Check 6: Health insurance protection
  if (user.healthInsurance === 'None') {
    whyPartialReasons.push('No health insurance listed; a single medical event could cause immediate policy default.');
    improvementActions.push('Evaluate low-cost basic health insurance protection before long-term wealth plans.');
  }

  // Calculate deterministic readiness status & score
  const totalChecks = 6;
  const passedChecks = totalChecks - whyPartialReasons.length;
  const scorePercentage = Math.round((passedChecks / totalChecks) * 100);

  let status: 'NOT_READY' | 'PARTIAL' | 'READY' = 'PARTIAL';
  let headline = 'PARTIAL READINESS';
  let summary = 'You have enough information to identify important trade-offs, but not enough to make a confident commitment.';

  if (whyPartialReasons.length >= 4) {
    status = 'PARTIAL';
    headline = 'PARTIAL READINESS (CRITICAL UNKNOWNS)';
    summary = 'Important decision-critical facts are unverified. Committing now carries high structural and liquidity risk.';
  } else if (whyPartialReasons.length === 0) {
    status = 'READY';
    headline = 'HIGH DECISION READINESS';
    summary = 'All decision-critical facts and financial buffers are verified. You can now compare options on clear terms.';
  } else {
    status = 'PARTIAL';
    headline = 'PARTIAL READINESS';
    summary = 'Core numbers are identified, but key contractual and debt terms require verification before deciding.';
  }

  return {
    status,
    headline,
    scorePercentage,
    summary,
    whyPartialReasons,
    improvementActions,
  };
}

/**
 * Generate Risk and Trade-off Analysis Cards
 */
export function generateRiskAnalysis(
  offer: FinancialOffer,
  user: UserFinancialContext,
  metrics: DeterministicMetrics,
  debtRate: number | null
): RiskAssessmentItem[] {
  const risks: RiskAssessmentItem[] = [];

  // 1. Liquidity Risk
  const isSevereLiquidity = metrics.savingsCoverageMonths < 1.0;
  risks.push({
    id: 'risk-liquidity',
    category: 'Liquidity',
    level: isSevereLiquidity ? 'HIGH_CONCERN' : metrics.savingsCoverageMonths < 3.0 ? 'MODERATE_PRESSURE' : 'STABLE',
    headline: isSevereLiquidity ? 'High Liquidity Vulnerability' : 'Moderate Liquidity Reserve',
    reason: `Current liquid savings are ${formatINR(user.currentSavings)}, while the proposed plan requires ${formatINR(offer.monthlyPremium)}/month. Available cash covers only ${(metrics.savingsCoverageMonths).toFixed(2)} months of basic necessities.`,
    formulaKey: 'savingsCoverage',
  });

  // 2. Cash-Flow Pressure
  const isHighBurden = metrics.premiumBurdenPercent > 15;
  risks.push({
    id: 'risk-cash-flow',
    category: 'Cash-Flow Pressure',
    level: isHighBurden ? 'HIGH_CONCERN' : metrics.premiumBurdenPercent > 10 ? 'MODERATE_PRESSURE' : 'STABLE',
    headline: isHighBurden ? 'Significant Monthly Cash-Flow Pressure' : 'Manageable Cash-Flow Impact',
    reason: `Premium consumes ${metrics.premiumBurdenPercent.toFixed(1)}% of total monthly income and leaves only ${formatINR(metrics.remainingCashFlow)} buffer after essential household expenses.`,
    formulaKey: 'premiumBurden',
  });

  // 3. Existing Debt
  const isDebtUnknown = debtRate === null;
  risks.push({
    id: 'risk-debt',
    category: 'Existing Debt',
    level: 'REVIEW_REQUIRED',
    headline: isDebtUnknown ? 'Debt Interest Rate Unknown' : `Debt APR: ${debtRate}% p.a.`,
    reason: isDebtUnknown
      ? `You have ${formatINR(user.outstandingDebt)} in outstanding debt with an unknown interest rate. High-interest debt (e.g. 18%–36%) is mathematically more urgent to repay than investing in a 10% illustrative plan.`
      : `With a ${debtRate}% interest rate on ${formatINR(user.outstandingDebt)}, debt repayment yields a guaranteed, risk-free savings of ${debtRate}%.`,
    formulaKey: 'surplus',
  });

  // 4. Product Transparency
  const hasUnknownProductTerms = offer.guaranteedMaturity === null || offer.surrenderValueSchedule === null || offer.feesAndCharges === null;
  risks.push({
    id: 'risk-product',
    category: 'Product Transparency',
    level: hasUnknownProductTerms ? 'REVIEW_REQUIRED' : 'STABLE',
    headline: hasUnknownProductTerms ? 'Key Contract Terms Unverified' : 'Contract Terms Disclosed',
    reason: hasUnknownProductTerms
      ? 'The guaranteed portion of the maturity value, early surrender penalty schedule, and distributor charges are not disclosed in the brochure.'
      : 'Contract terms and surrender schedules are transparently available.',
  });

  // 5. Protection Gap
  const hasNoHealth = user.healthInsurance === 'None';
  risks.push({
    id: 'risk-protection',
    category: 'Protection Gap',
    level: hasNoHealth ? 'REVIEW_REQUIRED' : 'STABLE',
    headline: hasNoHealth ? 'Zero Health Insurance Protection' : 'Health Insurance Active',
    reason: hasNoHealth
      ? `Priya and her ${user.dependents} dependent currently have no health insurance. An unexpected medical event could force emergency borrowing and policy default.`
      : 'Health insurance is in place to absorb unforeseen medical emergencies.',
  });

  return risks;
}

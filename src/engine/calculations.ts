import { DeterministicMetrics, WhyExplanation } from '../types';

/**
 * Format numbers according to the Indian Numbering System (e.g. ₹6,00,000, ₹15,000)
 */
export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return 'UNKNOWN';
  }
  const isNegative = amount < 0;
  const absVal = Math.abs(Math.round(amount));

  const str = absVal.toString();
  let result = '';

  if (str.length <= 3) {
    result = str;
  } else {
    const lastThree = str.substring(str.length - 3);
    const otherNumbers = str.substring(0, str.length - 3);
    const formattedOther = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    result = `${formattedOther},${lastThree}`;
  }

  return `${isNegative ? '-' : ''}₹${result}`;
}

/**
 * Pure deterministic calculation engine
 */
export function calculateMetrics(
  monthlyIncome: number,
  monthlyExpenses: number,
  currentSavings: number,
  monthlyPremium: number
): DeterministicMetrics {
  const safeIncome = Math.max(1, monthlyIncome || 0);
  const safeExpenses = Math.max(0, monthlyExpenses || 0);
  const safeSavings = Math.max(0, currentSavings || 0);
  const safePremium = Math.max(0, monthlyPremium || 0);

  // 1. Monthly surplus before new commitments
  const monthlySurplus = safeIncome - safeExpenses;

  // 2. Premium burden as a percentage of total income
  const premiumBurdenPercent = (safePremium / safeIncome) * 100;

  // 3. Remaining monthly buffer after paying expenses and the new premium
  const remainingCashFlow = safeIncome - safeExpenses - safePremium;

  // 4. Savings coverage in terms of months of essential expenses
  const savingsCoverageMonths = safeExpenses > 0 ? safeSavings / safeExpenses : 0;

  // 5. Emergency buffer target (demo heuristic: 3 months of essential expenses)
  const emergencyBufferTarget = safeExpenses * 3;

  // 6. Gap to reach the 3-month emergency buffer
  const emergencyBufferGap = Math.max(0, emergencyBufferTarget - safeSavings);

  // Classification levels based on transparent heuristics
  let premiumBurdenLevel: 'LOWER' | 'MODERATE' | 'HIGH' = 'LOWER';
  if (premiumBurdenPercent > 20) {
    premiumBurdenLevel = 'HIGH';
  } else if (premiumBurdenPercent >= 10) {
    premiumBurdenLevel = 'MODERATE';
  }

  let savingsCoverageLevel: 'HIGH_CONCERN' | 'MODERATE' | 'ADEQUATE' = 'ADEQUATE';
  if (savingsCoverageMonths < 1.0) {
    savingsCoverageLevel = 'HIGH_CONCERN';
  } else if (savingsCoverageMonths < 3.0) {
    savingsCoverageLevel = 'MODERATE';
  }

  return {
    monthlySurplus,
    premiumBurdenPercent,
    remainingCashFlow,
    savingsCoverageMonths,
    emergencyBufferTarget,
    emergencyBufferGap,
    premiumBurdenLevel,
    savingsCoverageLevel,
  };
}

/**
 * Generate transparent explainability modal data for any metric
 */
export function getMetricExplanation(
  metricKey: 'surplus' | 'premiumBurden' | 'remainingCashFlow' | 'savingsCoverage' | 'emergencyGap',
  income: number,
  expenses: number,
  savings: number,
  premium: number
): WhyExplanation {
  const metrics = calculateMetrics(income, expenses, savings, premium);

  switch (metricKey) {
    case 'surplus':
      return {
        title: 'Monthly Surplus Calculation',
        metricLabel: 'Monthly Surplus',
        calculatedValue: formatINR(metrics.monthlySurplus),
        status: 'ESTIMATED',
        formula: 'Monthly Income − Monthly Essential Expenses',
        inputsUsed: [
          { label: 'Monthly Income', value: formatINR(income), source: 'User Financial Profile' },
          { label: 'Monthly Expenses', value: formatINR(expenses), source: 'User Financial Profile' },
        ],
        thresholdExplanation: 'Represents the total unallocated cash available each month before any new investments, savings, or debt service.',
        assumptions: [
          'Assumes all necessary personal, household, and business operational expenses are included in the stated monthly expenses.',
          'Assumes income arrives regularly without seasonal gaps in this baseline month.',
        ],
      };

    case 'premiumBurden':
      return {
        title: 'Premium Burden Ratio',
        metricLabel: 'Premium as % of Income',
        calculatedValue: `${metrics.premiumBurdenPercent.toFixed(1)}%`,
        status: 'ESTIMATED',
        formula: '(Monthly Premium ÷ Monthly Take-home Income) × 100',
        inputsUsed: [
          { label: 'Monthly Premium', value: formatINR(premium), source: 'Financial Offer Document' },
          { label: 'Monthly Income', value: formatINR(income), source: 'User Financial Profile' },
        ],
        thresholdExplanation:
          'Demo Planning Heuristic:\n• <10%: Lower cash-flow pressure\n• 10%–20%: Moderate pressure (Caution advised)\n• >20%: High commitment pressure',
        assumptions: [
          'Fixed recurring commitments exceeding 15%–20% of net income carry substantial lapse risk for self-employed individuals with variable income.',
        ],
      };

    case 'remainingCashFlow':
      return {
        title: 'Remaining Monthly Buffer',
        metricLabel: 'Remaining Cash Flow',
        calculatedValue: formatINR(metrics.remainingCashFlow),
        status: 'ESTIMATED',
        formula: 'Monthly Income − Monthly Expenses − Proposed Premium',
        inputsUsed: [
          { label: 'Monthly Income', value: formatINR(income), source: 'User Financial Profile' },
          { label: 'Monthly Expenses', value: formatINR(expenses), source: 'User Financial Profile' },
          { label: 'Monthly Premium', value: formatINR(premium), source: 'Financial Offer Document' },
        ],
        thresholdExplanation: 'The remaining monthly margin of safety to absorb unplanned price inflation, utility spikes, or family emergencies.',
        assumptions: [
          'If this number approaches zero or turns negative, even minor unexpected expenses will force debt borrowing or cause policy default.',
        ],
      };

    case 'savingsCoverage':
      return {
        title: 'Liquid Savings Coverage',
        metricLabel: 'Coverage Duration',
        calculatedValue: `${metrics.savingsCoverageMonths.toFixed(2)} Months`,
        status: 'ESTIMATED',
        formula: 'Current Liquid Savings ÷ Monthly Essential Expenses',
        inputsUsed: [
          { label: 'Current Savings', value: formatINR(savings), source: 'User Financial Profile' },
          { label: 'Monthly Expenses', value: formatINR(expenses), source: 'User Financial Profile' },
        ],
        thresholdExplanation:
          'Demo Planning Heuristic:\n• <1.0 Month: High liquidity concern (Severe vulnerability)\n• 1.0–3.0 Months: Moderate buffer\n• >3.0 Months: Adequate emergency cushion',
        assumptions: [
          `Assumes ${formatINR(savings)} is held in an instantly withdrawable bank account or cash.`,
          'Does not account for non-liquid assets or jewellery.',
        ],
      };

    case 'emergencyGap':
      return {
        title: 'Emergency Buffer Gap',
        metricLabel: 'Buffer Shortfall',
        calculatedValue: formatINR(metrics.emergencyBufferGap),
        status: 'ESTIMATED',
        formula: '(Monthly Expenses × 3 Months Target) − Current Savings',
        inputsUsed: [
          { label: '3-Month Buffer Target', value: formatINR(metrics.emergencyBufferTarget), source: 'Standard Financial Heuristic (3x Expenses)' },
          { label: 'Current Savings', value: formatINR(savings), source: 'User Financial Profile' },
        ],
        thresholdExplanation: 'Amount needed in safe, liquid savings before entering long-term illiquid commitments.',
        assumptions: [
          'Financial planning guidelines recommend 3–6 months of essential living expenses before committing surplus to 10–15 year lock-in contracts.',
        ],
      };
  }
}

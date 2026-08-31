import { FinancialOffer, UserFinancialContext, CriticalUnknown, VerificationQuestion, ScenarioOption } from '../types';

export const DEMO_USER_PRIYA: UserFinancialContext = {
  personaName: 'Priya Sharma',
  age: 29,
  occupation: 'Tailor / Self-employed',
  monthlyIncome: 15000,
  monthlyExpenses: 11000,
  currentSavings: 3000,
  outstandingDebt: 30000,
  debtInterestRate: null, // Deliberately UNKNOWN
  dependents: 1,
  incomeStability: 'Moderate',
  healthInsurance: 'None',
  financialGoal: 'Build long-term savings for child education while maintaining daily cash flow',
};

export const DEMO_OFFER_RAW_TEXT = `SECUREFUTURE WEALTH PLUS PLAN (BROCHURE EXCERPT)
Product Type: Non-Linked Participating Endowment Savings Plan
Monthly Commitment: ₹2,500 / month (or ₹30,000 annually)
Premium Paying Term (PPT): 10 Years
Policy Duration / Term: 15 Years
Projected Maturity Payout: ₹6,00,000 at the end of 15 years
Illustrative Annual Growth / Rate of Return: 10% p.a.
Life Cover: Included during active policy term
*Conditions Apply. Returns are illustrative based on fund performance and bonus declarations. 
Surrender values and charges as per policy document. Early exit may result in loss of paid premiums.`;

export const DEMO_OFFER_SECURE_FUTURE: FinancialOffer = {
  id: 'demo-secure-future-101',
  productName: 'SecureFuture Wealth Plan',
  category: 'Endowment / Savings-cum-Insurance Plan',
  providerName: 'Apex Life & Wealth Services (Fictional)',
  isDemo: true,
  monthlyPremium: 2500,
  policyTermYears: 15,
  paymentTermYears: 10,
  claimedMaturity: 600000,
  claimedAnnualReturnPercent: 10,
  guaranteedMaturity: null, // UNKNOWN
  surrenderValueSchedule: null, // UNKNOWN
  earlyExitPenalty: null, // UNKNOWN
  feesAndCharges: null, // UNKNOWN
  liquidityConditions: null, // UNKNOWN
  rawOfferText: DEMO_OFFER_RAW_TEXT,
  extractedTerms: [
    {
      id: 'term-premium',
      label: 'Monthly premium',
      value: 2500,
      displayValue: '₹2,500 / month',
      status: 'KNOWN',
      sourceSnippet: 'Monthly Commitment: ₹2,500 / month',
      explanation: 'Fixed regular cash outflow required from monthly income.',
    },
    {
      id: 'term-policy-term',
      label: 'Policy term',
      value: 15,
      displayValue: '15 years',
      status: 'KNOWN',
      sourceSnippet: 'Policy Duration / Term: 15 Years',
      explanation: 'Total holding duration before full maturity payout occurs.',
    },
    {
      id: 'term-payment-term',
      label: 'Premium payment term (PPT)',
      value: 10,
      displayValue: '10 years',
      status: 'KNOWN',
      sourceSnippet: 'Premium Paying Term (PPT): 10 Years',
      explanation: 'You must pay ₹2,500 every month for 120 consecutive months.',
    },
    {
      id: 'term-claimed-maturity',
      label: 'Claimed maturity payout',
      value: 600000,
      displayValue: '₹6,00,000',
      status: 'STATED',
      sourceSnippet: 'Projected Maturity Payout: ₹6,00,000 at end of 15 years',
      explanation: 'Stated illustration figure based on optimistic non-guaranteed bonuses.',
    },
    {
      id: 'term-claimed-return',
      label: 'Claimed annual return',
      value: 10,
      displayValue: '10% p.a. (Illustrative)',
      status: 'STATED',
      sourceSnippet: 'Illustrative Annual Growth / Rate of Return: 10% p.a.',
      explanation: 'Advertised rate of return. NOT guaranteed by regulation or contract.',
    },
    {
      id: 'term-guaranteed-value',
      label: 'Guaranteed maturity value',
      value: 'Not provided in offer document',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'The actual contractual minimum sum assured is missing.',
    },
    {
      id: 'term-surrender-value',
      label: 'Surrender value schedule',
      value: 'Not provided',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'If you cannot pay premiums after 2-3 years, how much cash is returned?',
    },
    {
      id: 'term-fees-charges',
      label: 'Fees, commissions & admin charges',
      value: 'Not disclosed in brochure',
      displayValue: 'Not disclosed (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'Upfront allocation charges, policy admin fees, and mortality deductions reduce effective yield.',
    },
    {
      id: 'term-liquidity-conditions',
      label: 'Liquidity / partial withdrawal rights',
      value: 'Not provided',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'Lock-in rules and penalty for withdrawing funds in an emergency.',
    },
  ],
};

export const DEMO_CRITICAL_UNKNOWNS: CriticalUnknown[] = [
  {
    id: 'unknown-debt-rate',
    title: 'Existing Debt Interest Rate',
    category: 'User Financial Context',
    whatIsMissing: 'The annual percentage interest rate (APR) on the outstanding ₹30,000 debt.',
    whyItMatters: 'If this debt is from an informal moneylender or microfinance (24%–36%+ p.a.), repaying it delivers an immediate guaranteed 24%–36% risk-free return, which far exceeds any 10% illustrative plan.',
    whatCouldChange: 'If debt interest is >15%, redirecting cash flow to clear debt first is mathematically superior to locking cash into a 15-year illiquid product.',
    whatToVerify: 'Check the exact interest calculation (monthly vs annual) on Priya\'s ₹30,000 outstanding balance.',
  },
  {
    id: 'unknown-guaranteed-maturity',
    title: 'Guaranteed Maturity Value',
    category: 'Product Contract Terms',
    whatIsMissing: 'The contractually guaranteed sum assured payable at maturity, separate from discretionary bonuses.',
    whyItMatters: 'The advertised ₹6,00,000 is merely an illustration assuming maximum non-guaranteed bonuses. Under regulatory 4% / 8% mandate rules, actual net yields on traditional plans often fall between 4.5%–5.5%.',
    whatCouldChange: 'If the guaranteed portion is only ₹3,00,000–₹3,50,000, the real purchasing power after 15 years of 6% inflation may be negative.',
    whatToVerify: 'Demand the official signed Standard Benefit Illustration table showing mandatory 4% and 8% gross return columns.',
  },
  {
    id: 'unknown-surrender-value',
    title: 'Surrender Value & Early-Exit Schedule',
    category: 'Liquidity & Risk',
    whatIsMissing: 'The Guaranteed Surrender Value (GSV) and Special Surrender Value (SSV) matrix across policy years 1 through 10.',
    whyItMatters: 'Priya is self-employed with moderate income variability and only ₹3,000 in emergency savings. If business dips and she lapses in year 2 or 3, she could lose 70%–100% of all paid premiums.',
    whatCouldChange: 'Knowing whether the policy has a 0% recovery in year 1-2 makes this commitment extremely high-risk for someone with near-zero liquidity.',
    whatToVerify: 'Inspect the surrender table in the policy wordings before signing.',
  },
  {
    id: 'unknown-charges',
    title: 'Product Fees, Charges & Commission Drag',
    category: 'Economics & Transparency',
    whatIsMissing: 'Breakdown of premium allocation charges, policy administrative fees, and agent commission deductions.',
    whyItMatters: 'High upfront charges in years 1–3 significantly drag down compounded net returns, requiring many years just to break even on invested principal.',
    whatCouldChange: 'Reveals whether the claimed 10% gross return translates to only ~5% net annualized internal rate of return (IRR).',
    whatToVerify: 'Ask the sales agent to disclose the Net Yield / Reduction in Yield (RIY) percentage.',
  },
];

export const DEMO_VERIFICATION_QUESTIONS: VerificationQuestion[] = [
  {
    id: 'q-prov-1',
    target: 'PROVIDER',
    priority: 'HIGH',
    question: 'What exact portion of the ₹6,00,000 maturity amount is contractually guaranteed versus discretionary bonus?',
    whyItMatters: 'Stated returns in brochures are illustrative projections. In traditional plans, guaranteed sum assured is often less than 60% of advertised maturity.',
    verifiedStatus: false,
  },
  {
    id: 'q-prov-2',
    target: 'PROVIDER',
    priority: 'HIGH',
    question: 'Can you provide the official, signed IRDAI/Regulatory Benefit Illustration table showing columns at 4% and 8% gross returns?',
    whyItMatters: 'This document is legally mandatory and shows the realistic net cash payouts after deducting all distributor commissions and insurer charges.',
    verifiedStatus: false,
  },
  {
    id: 'q-prov-3',
    target: 'PROVIDER',
    priority: 'HIGH',
    question: 'What is the exact Surrender Value if I am forced to stop paying premiums after 1, 2, 3, or 5 years?',
    whyItMatters: 'If Priya faces a medical emergency or tailoring slowdown, early surrender frequently forfeits 50% to 100% of deposited savings in early years.',
    verifiedStatus: false,
  },
  {
    id: 'q-prov-4',
    target: 'PROVIDER',
    priority: 'HIGH',
    question: 'What are the all-inclusive annual deductions (premium allocation charges, policy administration fees, mortality charges)?',
    whyItMatters: 'Cost deductions directly reduce compounding efficiency and reveal the true Internal Rate of Return (IRR).',
    verifiedStatus: false,
  },
  {
    id: 'q-prov-5',
    target: 'PROVIDER',
    priority: 'MEDIUM',
    question: 'What happens during the grace period if a monthly installment is delayed by 30 days?',
    whyItMatters: 'Variable freelance income can cause occasional payment timing mismatches; you must know grace penalties or auto-revival terms.',
    verifiedStatus: false,
  },
  {
    id: 'q-prov-6',
    target: 'PROVIDER',
    priority: 'MEDIUM',
    question: 'Is partial withdrawal permitted before the 15-year term ends without terminating the policy?',
    whyItMatters: 'Without liquidity, locked money cannot help when urgent family expenses arise.',
    verifiedStatus: false,
  },
  {
    id: 'q-self-1',
    target: 'SELF',
    priority: 'HIGH',
    question: 'What is the actual interest rate and monthly EMI on my ₹30,000 outstanding debt?',
    whyItMatters: 'If your debt is compounding at 18%–36% p.a., every ₹2,500 used to pay down debt saves more money than any savings plan can earn.',
    verifiedStatus: false,
  },
  {
    id: 'q-self-2',
    target: 'SELF',
    priority: 'HIGH',
    question: 'Do I have at least 3 months of basic living expenses (₹33,000) saved in an instantly accessible liquid bank account?',
    whyItMatters: 'Currently holding only ₹3,000. Committing ₹2,500/month leaves no cushion for sudden tailoring equipment repairs or child illness.',
    verifiedStatus: false,
  },
  {
    id: 'q-self-3',
    target: 'SELF',
    priority: 'HIGH',
    question: 'How will my family manage hospital expenses if an illness occurs, given I have zero health insurance?',
    whyItMatters: 'A single hospitalization could wipe out small savings and force high-interest borrowing or policy lapse.',
    verifiedStatus: false,
  },
  {
    id: 'q-self-4',
    target: 'SELF',
    priority: 'MEDIUM',
    question: 'Can I reliably commit ₹2,500 every single month for 120 consecutive months despite seasonal income dips?',
    whyItMatters: 'Self-employed income fluctuates. Missing payments in years 1-3 triggers harsh penalties on endowment policies.',
    verifiedStatus: false,
  },
];

export const DEMO_SCENARIO_OPTIONS: ScenarioOption[] = [
  {
    id: 'A',
    title: 'Option A: Commit to the 15-Year Plan',
    tagline: 'Lock in ₹2,500/month for 10 years towards the illustrative ₹6,00,000 goal',
    potentialBenefit: 'Enforces disciplined monthly savings habit and provides integrated life cover.',
    cashFlowImpact: 'Consumes 62.5% of current monthly surplus (₹2,500 of ₹4,000), leaving ₹1,500 buffer.',
    majorUnknowns: ['Actual guaranteed payout', 'Surrender penalty schedule', 'Hidden fee drag'],
    risks: ['Severe lapse risk if income drops in years 1–3', 'Locks funds in illiquid vehicle while emergency savings remain at ₹3,000'],
    tradeoffCondition: 'Only attractive if you already possess 3+ months emergency reserves, zero high-cost debt, and verified guaranteed returns exceeding inflation.',
  },
  {
    id: 'B',
    title: 'Option B: Prioritize Liquid Emergency Reserves',
    tagline: 'Direct surplus into accessible bank/FD savings until reaching ₹33,000 target',
    potentialBenefit: 'Builds vital financial resilience for Priya and child; protects against predatory debt during emergencies.',
    cashFlowImpact: 'Full ₹4,000 monthly surplus retained in flexible liquid accounts with 100% instant access.',
    majorUnknowns: ['Requires personal discipline without formal lock-in commitment'],
    risks: ['Lower long-term compounding compared to a 15-year growth vehicle if discipline slips'],
    tradeoffCondition: 'Strongly attractive right now due to Priya\'s vulnerable ₹3,000 current savings and moderate income fluctuation.',
  },
  {
    id: 'C',
    title: 'Option C: Accelerate Outstanding Debt Clearance',
    tagline: 'Deploy surplus to eliminate the ₹30,000 debt balance within 8–10 months',
    potentialBenefit: 'Eliminates ongoing interest drain; frees up future monthly cash flow permanently.',
    cashFlowImpact: 'Directs ₹3,000–₹4,000/month to clear debt principal in under 9 months.',
    majorUnknowns: ['Actual debt APR needs verification'],
    risks: ['Short-term postponement of long-term wealth accumulation'],
    tradeoffCondition: 'Overwhelmingly superior if the debt interest rate is above 12% p.a., as debt repayment yields a guaranteed, tax-free return equal to the loan APR.',
  },
];

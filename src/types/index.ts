export type TermStatus = 'KNOWN' | 'STATED' | 'ESTIMATED' | 'UNKNOWN' | 'NEEDS_VERIFICATION';

export interface ExtractedTerm {
  id: string;
  label: string;
  value: string | number;
  displayValue: string;
  status: TermStatus;
  isCritical?: boolean;
  sourceSnippet?: string;
  explanation?: string;
}

export interface FinancialOffer {
  id: string;
  productName: string;
  category: string;
  providerName?: string;
  isDemo: boolean;
  monthlyPremium: number;
  policyTermYears: number;
  paymentTermYears: number;
  claimedMaturity: number;
  claimedAnnualReturnPercent?: number;
  guaranteedMaturity: number | null; // null = Unknown
  surrenderValueSchedule: string | null; // null = Unknown
  earlyExitPenalty: string | null;
  feesAndCharges: string | null;
  liquidityConditions: string | null;
  rawOfferText: string;
  extractedTerms: ExtractedTerm[];
}

export interface UserFinancialContext {
  monthlyIncome: number;
  monthlyExpenses: number;
  currentSavings: number;
  outstandingDebt: number;
  debtInterestRate: number | null; // null = Unknown
  dependents: number;
  incomeStability: 'Low' | 'Moderate' | 'High';
  healthInsurance: 'None' | 'Individual' | 'Family Floater' | 'Employer Provided';
  financialGoal: string;
  personaName?: string;
  occupation?: string;
  age?: number;
}

export interface DeterministicMetrics {
  monthlySurplus: number;
  premiumBurdenPercent: number;
  remainingCashFlow: number;
  savingsCoverageMonths: number;
  emergencyBufferTarget: number;
  emergencyBufferGap: number;
  premiumBurdenLevel: 'LOWER' | 'MODERATE' | 'HIGH';
  savingsCoverageLevel: 'HIGH_CONCERN' | 'MODERATE' | 'ADEQUATE';
}

export interface CriticalUnknown {
  id: string;
  title: string;
  category: string;
  whatIsMissing: string;
  whyItMatters: string;
  whatCouldChange: string;
  whatToVerify: string;
}

export interface ReadinessAssessment {
  status: 'NOT_READY' | 'PARTIAL' | 'READY';
  headline: string;
  scorePercentage: number;
  summary: string;
  whyPartialReasons: string[];
  improvementActions: string[];
}

export interface RiskAssessmentItem {
  id: string;
  category: 'Liquidity' | 'Cash-Flow Pressure' | 'Existing Debt' | 'Product Transparency' | 'Protection Gap';
  level: 'HIGH_CONCERN' | 'MODERATE_PRESSURE' | 'REVIEW_REQUIRED' | 'STABLE';
  headline: string;
  reason: string;
  formulaKey?: string;
}

export interface SimulationState {
  debtInterestRate: number | null;
  monthlyIncome: number;
  currentSavings: number;
  monthlyPremium: number;
}

export interface ScenarioOption {
  id: 'A' | 'B' | 'C';
  title: string;
  tagline: string;
  potentialBenefit: string;
  cashFlowImpact: string;
  majorUnknowns: string[];
  risks: string[];
  tradeoffCondition: string;
}

export interface VerificationQuestion {
  id: string;
  target: 'PROVIDER' | 'SELF';
  priority: 'HIGH' | 'MEDIUM';
  question: string;
  whyItMatters: string;
  verifiedStatus: boolean;
  answerNotes?: string;
}

export type StepId =
  | 'landing'
  | 'offer'
  | 'terms'
  | 'context'
  | 'known_unknown'
  | 'readiness'
  | 'risks'
  | 'simulator'
  | 'verify'
  | 'brief'
  | 'scam';

// ---------------------------------------------------------------------------
// Scam & Pressure Check (§16)
// ---------------------------------------------------------------------------
export interface ScamSignal {
  id: string;
  label: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  detected: boolean;
  evidence: string; // matched phrase from the message, or "—"
  whyRisky: string;
}

export interface ScamAnalysis {
  verdict: 'HIGH_RISK' | 'CAUTION' | 'LOW_SIGNAL';
  riskScore: number; // 0–100
  headline: string;
  summary: string;
  signals: ScamSignal[]; // all signals, detected + not detected
  detectedCount: number;
  verificationChecklist: string[];
}

// ---------------------------------------------------------------------------
// Safety Nets & Protection Information (§17)
// ---------------------------------------------------------------------------
export interface SafetyNetScheme {
  id: string;
  name: string;
  shortName: string;
  category: 'Health' | 'Life' | 'Accident' | 'Pension' | 'Savings';
  relevanceReason: string;
  indicativeCost: string;
  officialSource: string;
  officialUrl: string;
}

// ---------------------------------------------------------------------------
// Financial Education Layer (§18)
// ---------------------------------------------------------------------------
export interface GlossaryConcept {
  id: string;
  term: string;
  plainMeaning: string;
  whyItMattersHere: string;
}

export interface WhyExplanation {
  title: string;
  metricLabel: string;
  calculatedValue: string;
  status: 'KNOWN' | 'ESTIMATED' | 'UNKNOWN';
  formula: string;
  inputsUsed: { label: string; value: string; source: string }[];
  thresholdExplanation: string;
  assumptions: string[];
}

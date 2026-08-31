import { SafetyNetScheme, UserFinancialContext } from '../types';

/**
 * Safety Nets & Protection Information (§17).
 *
 * Surfaces potentially relevant Indian public protection schemes based on the
 * user's context. Per the spec, Neev distinguishes *educational relevance* from
 * *authoritative eligibility*: it never claims the user is definitely eligible,
 * and always points to the official source for verification.
 */

interface SchemeDefinition extends Omit<SafetyNetScheme, 'relevanceReason'> {
  isRelevant: (u: UserFinancialContext) => boolean;
  reasonFor: (u: UserFinancialContext) => string;
}

const SCHEMES: SchemeDefinition[] = [
  {
    id: 'pmjay',
    name: 'Ayushman Bharat — PM Jan Arogya Yojana (PM-JAY)',
    shortName: 'PM-JAY',
    category: 'Health',
    indicativeCost: 'Free cover up to ₹5 lakh/year for eligible families',
    officialSource: 'National Health Authority',
    officialUrl: 'https://pmjay.gov.in',
    isRelevant: (u) => u.healthInsurance === 'None',
    reasonFor: () =>
      'You currently have no health insurance. A single hospitalisation is the most common trigger of a debt spiral, so a health safety net is a higher priority than a long-term savings plan.',
  },
  {
    id: 'pmjjby',
    name: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (life cover)',
    shortName: 'PMJJBY',
    category: 'Life',
    indicativeCost: '≈ ₹436/year for ₹2 lakh life cover',
    officialSource: 'Dept. of Financial Services',
    officialUrl: 'https://www.jansuraksha.gov.in',
    isRelevant: (u) => u.dependents > 0,
    reasonFor: (u) =>
      `You have ${u.dependents} dependent${u.dependents > 1 ? 's' : ''} relying on your income. Very low-cost term life cover protects them far more efficiently than the life-cover bundled inside an expensive endowment plan.`,
  },
  {
    id: 'pmsby',
    name: 'Pradhan Mantri Suraksha Bima Yojana (accident cover)',
    shortName: 'PMSBY',
    category: 'Accident',
    indicativeCost: '≈ ₹20/year for ₹2 lakh accident cover',
    officialSource: 'Dept. of Financial Services',
    officialUrl: 'https://www.jansuraksha.gov.in',
    isRelevant: (u) => u.occupation?.toLowerCase().includes('self') === true || u.incomeStability !== 'High',
    reasonFor: () =>
      'Your income depends on your ability to work. An accident that stops you earning is a real risk; accident cover at ~₹20/year is an inexpensive shock-absorber.',
  },
  {
    id: 'apy',
    name: 'Atal Pension Yojana (guaranteed pension)',
    shortName: 'APY',
    category: 'Pension',
    indicativeCost: 'Small monthly contribution; guaranteed ₹1,000–₹5,000/mo pension',
    officialSource: 'PFRDA',
    officialUrl: 'https://www.npscra.nsdl.co.in',
    isRelevant: (u) => (u.age ?? 99) < 40 && (u.occupation?.toLowerCase().includes('self') === true),
    reasonFor: () =>
      'As a self-employed worker without an employer pension, a low-cost guaranteed government pension is worth comparing against a private plan — once your emergency buffer and high-cost debt are handled.',
  },
];

export function getRelevantSafetyNets(user: UserFinancialContext): SafetyNetScheme[] {
  return SCHEMES.filter((s) => s.isRelevant(user)).map((s) => ({
    id: s.id,
    name: s.name,
    shortName: s.shortName,
    category: s.category,
    indicativeCost: s.indicativeCost,
    officialSource: s.officialSource,
    officialUrl: s.officialUrl,
    relevanceReason: s.reasonFor(user),
  }));
}

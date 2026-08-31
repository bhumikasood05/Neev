import { GlossaryConcept } from '../types';

/**
 * Financial Education Layer (§18).
 *
 * A contextual concept dictionary. Education in Neev is *contextual*: a concept
 * is explained because it matters to the decision in front of the user, not as a
 * generic learning library. `getConceptsForDecision` returns the handful of
 * concepts a user actually needs to understand THIS endowment/investment
 * decision.
 */

export const GLOSSARY: Record<string, GlossaryConcept> = {
  endowment: {
    id: 'endowment',
    term: 'Endowment plan',
    plainMeaning:
      'A product that mixes life insurance with long-term savings. You pay a regular premium; at the end of the term you get a maturity amount.',
    whyItMattersHere:
      'Endowment plans bundle insurance and investment together, which usually makes both more expensive and less transparent than buying them separately.',
  },
  guaranteed_vs_illustrative: {
    id: 'guaranteed_vs_illustrative',
    term: 'Guaranteed vs illustrative returns',
    plainMeaning:
      '"Guaranteed" is the minimum the contract legally must pay. "Illustrative" (or projected) is an optimistic example that is not promised.',
    whyItMattersHere:
      'The ₹6,00,000 maturity here is illustrative. The guaranteed portion is often far lower — this single distinction can change the whole decision.',
  },
  surrender_value: {
    id: 'surrender_value',
    term: 'Surrender value',
    plainMeaning:
      'The cash you get back if you stop the policy early and exit before the term ends.',
    whyItMattersHere:
      'In early years the surrender value can be close to zero — meaning you could lose most of what you paid if you need the money back.',
  },
  irr: {
    id: 'irr',
    term: 'IRR / net yield',
    plainMeaning:
      'The true annual return on your money after all fees and charges are deducted — the number that actually matters.',
    whyItMattersHere:
      'A plan advertising "10%" can deliver a net IRR of only ~5% once commissions and charges are removed. Always ask for the net yield.',
  },
  emergency_fund: {
    id: 'emergency_fund',
    term: 'Emergency fund',
    plainMeaning:
      'Easily accessible money (typically 3–6 months of expenses) kept aside for unexpected costs like medical bills or repairs.',
    whyItMattersHere:
      'With only ₹3,000 saved, locking cash into a 15-year plan removes the very buffer needed to survive an income dip without borrowing.',
  },
  liquidity: {
    id: 'liquidity',
    term: 'Liquidity',
    plainMeaning:
      'How quickly you can turn something back into spendable cash without a penalty.',
    whyItMattersHere:
      'A 15-year plan is highly illiquid. Money you might need soon should not go into an illiquid product.',
  },
  apr: {
    id: 'apr',
    term: 'APR (interest rate on debt)',
    plainMeaning:
      'The yearly cost of borrowing, expressed as a percentage of the amount owed.',
    whyItMattersHere:
      'If existing debt costs more than an investment earns, repaying the debt is a guaranteed, risk-free "return" — which is why the unknown debt APR is decision-critical.',
  },
  compounding: {
    id: 'compounding',
    term: 'Compounding',
    plainMeaning:
      'Earning returns on your past returns, so money grows faster over long periods.',
    whyItMattersHere:
      'Compounding works both ways: it grows your savings, but it also grows high-interest debt against you if left unpaid.',
  },
  inflation: {
    id: 'inflation',
    term: 'Inflation',
    plainMeaning:
      'The gradual rise in prices over time, which reduces what a fixed sum of money can buy.',
    whyItMattersHere:
      "₹6,00,000 in 15 years will buy far less than ₹6,00,000 today. A return that barely beats inflation may be a real-terms loss.",
  },
};

/**
 * Returns the concepts most relevant to the current endowment/investment
 * decision, in the order a user should learn them.
 */
export function getConceptsForDecision(): GlossaryConcept[] {
  return [
    GLOSSARY.guaranteed_vs_illustrative,
    GLOSSARY.surrender_value,
    GLOSSARY.irr,
    GLOSSARY.emergency_fund,
    GLOSSARY.apr,
    GLOSSARY.inflation,
  ];
}

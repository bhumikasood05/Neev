import { FinancialOffer, ExtractedTerm } from '../types';
import { DEMO_OFFER_SECURE_FUTURE } from '../data/demoScenario';

/**
 * Deterministic text extractor for financial offer brochures/proposals
 */
export function extractTermsFromText(rawText: string): FinancialOffer {
  const text = rawText.trim();

  // If text is empty or matches demo pattern, return the canonical demo offer
  if (!text || text.toLowerCase().includes('securefuture') || text.toLowerCase().includes('fictional')) {
    return {
      ...DEMO_OFFER_SECURE_FUTURE,
      rawOfferText: text || DEMO_OFFER_SECURE_FUTURE.rawOfferText,
    };
  }

  // Deterministic regex parsing for custom pasted offers
  let productName = 'Custom Financial Proposal';
  const nameMatch = text.match(/(?:plan|product|policy|scheme|name)[:\s]+([^\n,.]+)/i);
  if (nameMatch && nameMatch[1]) {
    productName = nameMatch[1].trim();
  }

  // Premium extraction
  let monthlyPremium = 2500;
  const premiumMatch = text.match(/(?:premium|monthly|commitment|deposit|installment|emi)[:\s]*(?:₹|rs\.?|inr)?\s*([\d,]+)/i);
  if (premiumMatch && premiumMatch[1]) {
    const parsed = parseInt(premiumMatch[1].replace(/,/g, ''), 10);
    if (!isNaN(parsed) && parsed > 0) {
      monthlyPremium = parsed;
    }
  }

  // Policy term extraction
  let policyTermYears = 15;
  const termMatch = text.match(/(?:policy\s*term|duration|period|tenure)[:\s]*(\d+)\s*(?:years|yrs|y)?/i);
  if (termMatch && termMatch[1]) {
    const parsed = parseInt(termMatch[1], 10);
    if (!isNaN(parsed) && parsed > 0) {
      policyTermYears = parsed;
    }
  }

  // Payment term extraction
  let paymentTermYears = 10;
  const pptMatch = text.match(/(?:ppt|payment\s*term|paying\s*term|premium\s*payment)[:\s]*(\d+)\s*(?:years|yrs|y)?/i);
  if (pptMatch && pptMatch[1]) {
    const parsed = parseInt(pptMatch[1], 10);
    if (!isNaN(parsed) && parsed > 0) {
      paymentTermYears = parsed;
    }
  } else {
    paymentTermYears = Math.min(policyTermYears, 10);
  }

  // Claimed maturity extraction
  let claimedMaturity = 600000;
  const maturityMatch = text.match(/(?:maturity|projected|corpus|payout|sum\s*assured)[:\s]*(?:₹|rs\.?|inr)?\s*([\d,]+)/i);
  if (maturityMatch && maturityMatch[1]) {
    const parsed = parseInt(maturityMatch[1].replace(/,/g, ''), 10);
    if (!isNaN(parsed) && parsed > 0) {
      claimedMaturity = parsed;
    }
  }

  // Claimed return extraction
  let claimedAnnualReturnPercent: number | undefined = undefined;
  const returnMatch = text.match(/(?:return|growth|rate|irr|yield|cagr)[:\s]*(\d+(?:\.\d+)?)\s*%/i);
  if (returnMatch && returnMatch[1]) {
    const parsed = parseFloat(returnMatch[1]);
    if (!isNaN(parsed)) {
      claimedAnnualReturnPercent = parsed;
    }
  }

  const extractedTerms: ExtractedTerm[] = [
    {
      id: 'term-premium',
      label: 'Monthly premium',
      value: monthlyPremium,
      displayValue: `₹${monthlyPremium.toLocaleString('en-IN')} / month`,
      status: 'KNOWN',
      explanation: 'Extracted from user input text.',
    },
    {
      id: 'term-policy-term',
      label: 'Policy term',
      value: policyTermYears,
      displayValue: `${policyTermYears} years`,
      status: 'KNOWN',
      explanation: 'Overall duration of the contract.',
    },
    {
      id: 'term-payment-term',
      label: 'Premium payment term',
      value: paymentTermYears,
      displayValue: `${paymentTermYears} years`,
      status: 'KNOWN',
      explanation: 'Number of years payments must be maintained.',
    },
    {
      id: 'term-claimed-maturity',
      label: 'Claimed maturity value',
      value: claimedMaturity,
      displayValue: `₹${claimedMaturity.toLocaleString('en-IN')}`,
      status: 'STATED',
      explanation: 'Projected or illustrative maturity amount quoted by seller.',
    },
    {
      id: 'term-claimed-return',
      label: 'Claimed annual return',
      value: claimedAnnualReturnPercent || '10% (Illustrative)',
      displayValue: claimedAnnualReturnPercent ? `${claimedAnnualReturnPercent}% p.a.` : 'Not explicitly declared',
      status: 'STATED',
      explanation: 'Stated or implied return rate; subject to market conditions or bonus declarations.',
    },
    {
      id: 'term-guaranteed-value',
      label: 'Guaranteed maturity value',
      value: 'Not provided in text',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'The contractually guaranteed minimum is absent from the excerpt.',
    },
    {
      id: 'term-surrender-value',
      label: 'Surrender value schedule',
      value: 'Not provided in text',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'Capital loss risk if exited before policy term completes.',
    },
    {
      id: 'term-fees-charges',
      label: 'Fees & administrative charges',
      value: 'Not provided in text',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'Allocation fees, mortality charges, and management deductions.',
    },
    {
      id: 'term-liquidity-conditions',
      label: 'Liquidity & loan conditions',
      value: 'Not provided in text',
      displayValue: 'Not provided (UNKNOWN)',
      status: 'UNKNOWN',
      isCritical: true,
      explanation: 'Emergency withdrawal rules and lock-in period.',
    },
  ];

  return {
    id: `custom-offer-${Date.now()}`,
    productName,
    category: 'Financial Savings / Investment Plan',
    isDemo: false,
    monthlyPremium,
    policyTermYears,
    paymentTermYears,
    claimedMaturity,
    claimedAnnualReturnPercent,
    guaranteedMaturity: null,
    surrenderValueSchedule: null,
    earlyExitPenalty: null,
    feesAndCharges: null,
    liquidityConditions: null,
    rawOfferText: text,
    extractedTerms,
  };
}

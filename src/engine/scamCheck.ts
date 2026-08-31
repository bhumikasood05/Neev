import { ScamAnalysis, ScamSignal } from '../types';

/**
 * Deterministic scam & pressure signal detector (§16).
 *
 * This is intentionally rule-based, not an LLM classifier. Every flag maps to a
 * transparent regex/keyword rule so the reasoning is fully explainable and the
 * output is reproducible for the demo. Neev never simply labels a message a
 * "scam" — it surfaces WHY each signal is risky and hands back a verification
 * checklist so the user learns the pattern.
 */

interface SignalRule {
  id: string;
  label: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  patterns: RegExp[];
  whyRisky: string;
}

const RULES: SignalRule[] = [
  {
    id: 'guaranteed-returns',
    label: 'Guaranteed or implausibly high returns',
    severity: 'HIGH',
    patterns: [
      /\b(100\s*%|guarantee[d]?|assured|risk[-\s]?free|no\s+risk|double\s+your|triple\s+your)\b/i,
      /\b(\d{2,3})\s*%\s*(return|profit|guaranteed|monthly|weekly|daily|in\s*\d+\s*days)/i,
      /₹?\s*[\d,]+\s*(becomes|grows to|turns into|→|->)\s*₹?\s*[\d,]+/i,
    ],
    whyRisky:
      'No legitimate regulated product can guarantee high returns. Markets carry risk; a guarantee of large, fast, "risk-free" gains is the single most common fraud signal.',
  },
  {
    id: 'urgency',
    label: 'Artificial urgency / limited slots',
    severity: 'HIGH',
    patterns: [
      /\b(today\s+only|last\s+chance|limited\s+(slots?|time|seats?|offer)|hurry|act\s+now|expires?\s+(today|soon|in)|only\s+\d+\s+(slots?|seats?|left)|closing\s+soon|before\s+midnight)\b/i,
    ],
    whyRisky:
      'Pressure to decide immediately is designed to stop you from verifying, asking questions, or consulting anyone. Genuine offers survive a 24-hour pause.',
  },
  {
    id: 'upfront-fee',
    label: 'Upfront fee before you receive anything',
    severity: 'HIGH',
    patterns: [
      /\b(processing\s+fee|registration\s+fee|activation\s+(fee|charge)|security\s+deposit|advance\s+(payment|fee)|pay\s+(first|upfront|now)|token\s+(amount|money)|gst\s+(charge|fee)\s+first|unlock\s+(fee|amount))\b/i,
    ],
    whyRisky:
      'Being asked to pay a fee first to "release" a bigger payout, prize, loan, or job is a classic advance-fee fraud. Legitimate payouts never require you to pay first.',
  },
  {
    id: 'pressure-transfer',
    label: 'Pressure to transfer money immediately',
    severity: 'HIGH',
    patterns: [
      /\b(transfer|send|deposit|pay|upi|gpay|phonepe|paytm|wallet|account\s+number|ifsc|scan\s+(this|the)?\s*qr|qr\s+code)\b/i,
    ],
    whyRisky:
      'Requests to move money to a personal UPI ID, wallet, or account — especially via a QR code you scan — are hard to reverse and untraceable. Verify the recipient independently first.',
  },
  {
    id: 'unclear-provider',
    label: 'Unclear or unverifiable provider identity',
    severity: 'MEDIUM',
    patterns: [
      /\b(dm\s+me|whatsapp\s+(me|only)|telegram|contact\s+on\s+whatsapp|personal\s+(number|account)|agent\s+code|forward\s+this)\b/i,
    ],
    whyRisky:
      'Real financial institutions operate through official, verifiable channels — not personal WhatsApp/Telegram accounts. A provider you cannot independently look up is a red flag.',
  },
  {
    id: 'too-good',
    label: 'Reward disproportionate to effort or stake',
    severity: 'MEDIUM',
    patterns: [
      /\b(you\s+(have\s+)?won|lottery|lucky\s+(draw|winner)|selected\s+(winner|for)|free\s+(gift|cash|prize|money)|congratulations)\b/i,
    ],
    whyRisky:
      'Unsolicited "you won" / "you were selected" messages create excitement to bypass judgment. You cannot win a lottery you never entered.',
  },
  {
    id: 'missing-terms',
    label: 'Missing or vague terms & conditions',
    severity: 'LOW',
    patterns: [
      /\b(no\s+(paperwork|documents?|kyc)\s+(needed|required)|instant\s+approval|guaranteed\s+approval|no\s+questions\s+asked)\b/i,
    ],
    whyRisky:
      'Skipping documentation, KYC, or written terms removes your paper trail and legal protection. Regulated products always come with disclosed terms.',
  },
];

export function analyzeMessageForScam(rawText: string): ScamAnalysis {
  const text = (rawText || '').trim();

  const signals: ScamSignal[] = RULES.map((rule) => {
    let evidence = '';
    for (const pattern of rule.patterns) {
      const match = text.match(pattern);
      if (match) {
        evidence = match[0].trim();
        break;
      }
    }
    return {
      id: rule.id,
      label: rule.label,
      severity: rule.severity,
      detected: evidence !== '',
      evidence: evidence || '—',
      whyRisky: rule.whyRisky,
    };
  });

  const detected = signals.filter((s) => s.detected);
  const detectedCount = detected.length;

  // Weighted deterministic risk score.
  const weight = { HIGH: 28, MEDIUM: 15, LOW: 8 } as const;
  const rawScore = detected.reduce((sum, s) => sum + weight[s.severity], 0);
  const riskScore = Math.min(100, rawScore);

  const highCount = detected.filter((s) => s.severity === 'HIGH').length;

  let verdict: ScamAnalysis['verdict'];
  let headline: string;
  let summary: string;

  if (highCount >= 2 || riskScore >= 55) {
    verdict = 'HIGH_RISK';
    headline = 'High-risk pattern — strong scam signals detected';
    summary =
      'This message shows multiple hallmarks of financial fraud. Do not pay, transfer money, or share account details. Treat it as a scam until independently proven otherwise.';
  } else if (detectedCount >= 1) {
    verdict = 'CAUTION';
    headline = 'Caution — some pressure/risk signals present';
    summary =
      'This message contains one or more manipulation or risk signals. It may not be an outright scam, but verify the sender and terms through official channels before acting.';
  } else {
    verdict = 'LOW_SIGNAL';
    headline = 'No obvious scam signals detected';
    summary =
      'Neev did not detect its common fraud patterns in this text. This is not a guarantee of safety — always verify the provider and read the full written terms before committing money.';
  }

  const verificationChecklist = buildChecklist(detected.map((s) => s.id), text);

  return {
    verdict,
    riskScore,
    headline,
    summary,
    signals,
    detectedCount,
    verificationChecklist,
  };
}

function buildChecklist(detectedIds: string[], text: string): string[] {
  const checklist: string[] = [];
  const has = (id: string) => detectedIds.includes(id);

  if (has('guaranteed-returns')) {
    checklist.push(
      'Ask: "Can you put this guaranteed return in writing, signed, on company letterhead?" A refusal confirms the risk.'
    );
  }
  if (has('upfront-fee') || has('pressure-transfer')) {
    checklist.push(
      'Do not pay any upfront fee or transfer money to a personal UPI/wallet/account. Verify the recipient independently first.'
    );
  }
  if (has('urgency')) {
    checklist.push(
      'Deliberately wait 24 hours. A legitimate offer will still be available; a scam relies on you not pausing.'
    );
  }
  if (has('unclear-provider') || has('too-good')) {
    checklist.push(
      'Look up the company on the official regulator register (RBI / SEBI / IRDAI) and confirm the contact details on the regulator\'s own website — not from the message.'
    );
  }
  if (has('missing-terms')) {
    checklist.push(
      'Insist on the full written terms, KYC, and documentation before any commitment. No paperwork = no legal protection.'
    );
  }

  // Universal steps always included.
  checklist.push(
    'Never share OTPs, PINs, passwords, or card CVV — no legitimate institution will ever ask for them.'
  );
  checklist.push(
    'If money was already sent, call your bank immediately and report it on the national cyber-fraud helpline 1930 (India).'
  );

  return checklist;
}

import { config } from './config.js';
import { PaymentIntent, PolicyDecision } from './types.js';

export class PolicyEngine {
  evaluate(intent: PaymentIntent): PolicyDecision {
    const reasons: string[] = [];
    let allowed = true;
    let risk: PolicyDecision['risk'] = 'low';

    if (!/^0\.0\.\d+$/.test(intent.recipientAccountId)) {
      allowed = false;
      risk = 'blocked';
      reasons.push('Recipient is not a valid Hedera account ID.');
    }
    if (intent.amountHbar > config.MAX_HBAR_PER_TRANSFER) {
      allowed = false;
      risk = 'blocked';
      reasons.push(`Amount exceeds configured cap of ${config.MAX_HBAR_PER_TRANSFER} HBAR.`);
    } else if (intent.amountHbar > config.MAX_HBAR_PER_TRANSFER * 0.5) {
      risk = 'medium';
      reasons.push('Amount is above 50% of the configured transfer cap.');
    }
    if (intent.memo.length > 100) {
      allowed = false;
      risk = 'blocked';
      reasons.push('Memo exceeds Hedera transaction memo length guidance.');
    }
    if (reasons.length === 0) reasons.push('Intent passed account, amount, and memo policy checks.');

    return { allowed, risk, reasons, requiresConfirmation: config.REQUIRE_CONFIRMATION };
  }
}

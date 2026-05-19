import { PaymentIntent } from './types.js';

const ACCOUNT_RE = /0\.0\.\d+/;
const AMOUNT_RE = /(\d+(?:\.\d+)?)\s*(?:hbar|ℏ)/i;

export class IntentParser {
  parse(message: string): PaymentIntent {
    const account = message.match(ACCOUNT_RE)?.[0];
    const amountRaw = message.match(AMOUNT_RE)?.[1];
    if (!account) throw new Error('No Hedera account ID found. Include a recipient like 0.0.1234567.');
    if (!amountRaw) throw new Error('No HBAR amount found. Include an amount like 3 HBAR.');
    const amountHbar = Number(amountRaw);
    if (!Number.isFinite(amountHbar) || amountHbar <= 0) throw new Error('Invalid HBAR amount.');
    const memo = this.extractMemo(message);
    return {
      kind: 'hbar_transfer',
      amountHbar,
      recipientAccountId: account,
      memo,
      confidence: 0.91,
      originalRequest: message,
    };
  }

  private extractMemo(message: string): string {
    const invoice = message.match(/(?:invoice|inv|memo|for|payment|bayar|untuk)[:#\s-]+([a-z0-9][a-z0-9 _.-]{1,80})/i)?.[1];
    const cleaned = (invoice || 'AI-agent commercial payment').replace(/\s+/g, ' ').trim();
    return cleaned.slice(0, 90);
  }
}

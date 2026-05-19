import { describe, expect, it } from 'vitest';
import { IntentParser } from '../src/parser.js';
import { PolicyEngine } from '../src/policy.js';
import { HBaristaAgent } from '../src/agent.js';

describe('HBaristaAgent', () => {
  it('parses a payment request', () => {
    const intent = new IntentParser().parse('send 3 HBAR to 0.0.1234567 for invoice 42');
    expect(intent.amountHbar).toBe(3);
    expect(intent.recipientAccountId).toBe('0.0.1234567');
    expect(intent.memo).toContain('invoice');
  });

  it('blocks transfers above policy cap', () => {
    const intent = new IntentParser().parse('send 999 HBAR to 0.0.1234567 for invoice 42');
    const decision = new PolicyEngine().evaluate(intent);
    expect(decision.allowed).toBe(false);
    expect(decision.risk).toBe('blocked');
  });

  it('executes a safe mock transaction end-to-end', async () => {
    const result = await new HBaristaAgent().execute('pay 2 HBAR to 0.0.1234567 for invoice 42', true);
    expect(result.ok).toBe(true);
    expect(result.receipt?.status).toBe('SUCCESS');
    expect(result.receipt?.hashscanUrl).toContain('hashscan.io');
  });

  it('requires a Hedera recipient account', async () => {
    const result = await new HBaristaAgent().execute('pay 2 HBAR for invoice 42', true);
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/account/i);
  });
});

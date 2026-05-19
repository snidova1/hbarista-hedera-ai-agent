import { IntentParser } from './parser.js';
import { PolicyEngine } from './policy.js';
import { createExecutor, HederaExecutor } from './executor.js';
import { AgentResult } from './types.js';

export class HBaristaAgent {
  constructor(
    private parser = new IntentParser(),
    private policy = new PolicyEngine(),
    private executor: HederaExecutor = createExecutor(),
  ) {}

  async execute(message: string, confirmed = true): Promise<AgentResult> {
    const trace: string[] = [];
    try {
      trace.push('Received commercial payment request.');
      const intent = this.parser.parse(message);
      trace.push(`Parsed intent: send ${intent.amountHbar} HBAR to ${intent.recipientAccountId}.`);
      const decision = this.policy.evaluate(intent);
      trace.push(`Policy decision: ${decision.allowed ? 'allowed' : 'blocked'} (${decision.risk}).`);
      if (!decision.allowed) return { ok: false, intent, policy: decision, error: decision.reasons.join(' '), reasoningTrace: trace };
      if (decision.requiresConfirmation && !confirmed) {
        trace.push('Execution paused awaiting human confirmation.');
        return { ok: false, intent, policy: decision, error: 'Confirmation required before execution.', reasoningTrace: trace };
      }
      trace.push('Submitting transaction through Hedera executor.');
      const receipt = await this.executor.execute(intent);
      trace.push(`Execution complete: ${receipt.status} (${receipt.mode}).`);
      return { ok: receipt.status === 'SUCCESS', intent, policy: decision, receipt, reasoningTrace: trace };
    } catch (err) {
      trace.push('Agent failed before transaction submission.');
      return { ok: false, error: err instanceof Error ? err.message : String(err), reasoningTrace: trace };
    }
  }
}

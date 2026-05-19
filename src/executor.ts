import { AccountId, Client, Hbar, PrivateKey, TransferTransaction } from '@hiero-ledger/sdk';
import { config, hasLiveHederaCredentials } from './config.js';
import { ExecutionReceipt, PaymentIntent } from './types.js';

export interface HederaExecutor {
  execute(intent: PaymentIntent): Promise<ExecutionReceipt>;
}

function explorerUrl(txId: string): string {
  return `https://hashscan.io/${config.HEDERA_NETWORK}/transaction/${encodeURIComponent(txId)}`;
}

export class MockHederaExecutor implements HederaExecutor {
  async execute(intent: PaymentIntent): Promise<ExecutionReceipt> {
    const ts = Date.now();
    const transactionId = `0.0.424242@${Math.floor(ts / 1000)}.${String(ts % 1000).padStart(9, '0')}`;
    return {
      mode: 'mock',
      status: 'SUCCESS',
      transactionId,
      hashscanUrl: explorerUrl(transactionId),
      network: config.HEDERA_NETWORK,
      memo: intent.memo,
      amountHbar: intent.amountHbar,
      recipientAccountId: intent.recipientAccountId,
      timestamp: new Date(ts).toISOString(),
    };
  }
}

export class HederaSdkExecutor implements HederaExecutor {
  private client: Client;

  constructor() {
    if (!hasLiveHederaCredentials) throw new Error('Missing live Hedera credentials.');
    this.client = config.HEDERA_NETWORK === 'mainnet' ? Client.forMainnet() : config.HEDERA_NETWORK === 'previewnet' ? Client.forPreviewnet() : Client.forTestnet();
    this.client.setOperator(AccountId.fromString(config.HEDERA_ACCOUNT_ID!), PrivateKey.fromString(config.HEDERA_PRIVATE_KEY!));
  }

  async execute(intent: PaymentIntent): Promise<ExecutionReceipt> {
    const tx = await new TransferTransaction()
      .addHbarTransfer(AccountId.fromString(config.HEDERA_ACCOUNT_ID!), new Hbar(-intent.amountHbar))
      .addHbarTransfer(AccountId.fromString(intent.recipientAccountId), new Hbar(intent.amountHbar))
      .setTransactionMemo(intent.memo)
      .execute(this.client);
    const receipt = await tx.getReceipt(this.client);
    const transactionId = tx.transactionId?.toString() ?? 'unknown';
    return {
      mode: 'live',
      status: receipt.status.toString() === 'SUCCESS' ? 'SUCCESS' : 'FAILED',
      transactionId,
      hashscanUrl: explorerUrl(transactionId),
      network: config.HEDERA_NETWORK,
      memo: intent.memo,
      amountHbar: intent.amountHbar,
      recipientAccountId: intent.recipientAccountId,
      timestamp: new Date().toISOString(),
    };
  }
}

export function createExecutor(): HederaExecutor {
  return hasLiveHederaCredentials ? new HederaSdkExecutor() : new MockHederaExecutor();
}

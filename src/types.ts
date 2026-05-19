export type Network = 'testnet' | 'mainnet' | 'previewnet';

export interface PaymentIntent {
  kind: 'hbar_transfer';
  amountHbar: number;
  recipientAccountId: string;
  memo: string;
  confidence: number;
  originalRequest: string;
}

export interface PolicyDecision {
  allowed: boolean;
  risk: 'low' | 'medium' | 'high' | 'blocked';
  reasons: string[];
  requiresConfirmation: boolean;
}

export interface ExecutionReceipt {
  mode: 'mock' | 'live';
  status: 'SUCCESS' | 'REJECTED' | 'FAILED';
  transactionId: string;
  hashscanUrl: string;
  network: Network;
  memo: string;
  amountHbar: number;
  recipientAccountId: string;
  timestamp: string;
}

export interface AgentResult {
  ok: boolean;
  intent?: PaymentIntent;
  policy?: PolicyDecision;
  receipt?: ExecutionReceipt;
  error?: string;
  reasoningTrace: string[];
}

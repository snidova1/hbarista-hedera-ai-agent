import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  HEDERA_NETWORK: z.enum(['testnet', 'mainnet', 'previewnet']).default('testnet'),
  HEDERA_ACCOUNT_ID: z.string().optional(),
  HEDERA_PRIVATE_KEY: z.string().optional(),
  MAX_HBAR_PER_TRANSFER: z.coerce.number().positive().default(25),
  REQUIRE_CONFIRMATION: z.coerce.boolean().default(true),
  PORT: z.coerce.number().int().positive().default(8787),
});

export const config = schema.parse(process.env);
export const hasLiveHederaCredentials = Boolean(config.HEDERA_ACCOUNT_ID && config.HEDERA_PRIVATE_KEY);

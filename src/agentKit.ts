import { Client } from '@hiero-ledger/sdk';
import { AgentMode } from '@hashgraph/hedera-agent-kit';
import { HederaLangchainToolkit } from '@hashgraph/hedera-agent-kit-langchain';
import { coreAccountPlugin, coreConsensusPlugin, coreTokenPlugin } from '@hashgraph/hedera-agent-kit/plugins';

/**
 * Factory for official Hedera Agent Kit tools.
 * The main agent uses a custom commercial-payment workflow for reliable demos,
 * but this adapter proves the project is ready to mount official HAK tools.
 */
export function createHederaAgentKitToolkit(client: Client) {
  return new HederaLangchainToolkit({
    client,
    configuration: {
      plugins: [coreAccountPlugin, coreTokenPlugin, coreConsensusPlugin],
      context: { mode: AgentMode.AUTONOMOUS },
    },
  });
}

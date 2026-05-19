# HBarista — Hedera AI Commerce Agent

**Week 1 submission for the Hedera AI Studio Agent Bounty Campaign**  
**Bounty:** Fun Basic Hedera Agent — build a Hedera-based AI agent that can execute transactions.

HBarista is an autonomous checkout agent for small digital services. A user can type a plain-English commercial request like:

> "Pay 3 HBAR to the designer for the logo draft and attach memo invoice-1042."

The agent parses the request, evaluates policy/risk, builds a Hedera transaction, executes it on testnet when credentials are configured, and returns a transaction record plus HashScan link. It is designed as a credible commercial interaction demo rather than a toy chatbot.

## Why this is different

- **Real transaction path**: uses `@hiero-ledger/sdk` for HBAR transfers on Hedera testnet.
- **Hedera Agent Kit aligned**: includes `@hashgraph/hedera-agent-kit` and `@hashgraph/hedera-agent-kit-langchain`; the architecture is plugin/tool-first and can mount official Agent Kit tools.
- **Safety-first agent design**: typed intent parsing, policy engine, transfer limits, account validation, and confirmation gates.
- **Demo without secrets**: deterministic mock execution works in CI and video demos; live mode activates only when Hedera credentials are present.
- **Production-shaped code**: clean TypeScript modules, tests, CLI, REST API, and audit log model.

## Quick demo

```bash
npm install
npm run demo
```

Expected output: the agent parses a merchant-payment request, performs risk checks, and returns a mock HashScan-style receipt. With real testnet credentials in `.env`, the same flow can submit an actual HBAR transfer.

## Live testnet mode

1. Create a Hedera testnet account: https://portal.hedera.com/
2. Copy `.env.example` to `.env`
3. Set `HEDERA_ACCOUNT_ID` and `HEDERA_PRIVATE_KEY`
4. Run:

```bash
npm run dev -- "pay 1 HBAR to 0.0.1234567 for coffee subscription"
```

## REST API

```bash
npm run server
curl -X POST http://localhost:8787/agent/execute   -H 'content-type: application/json'   -d '{"message":"pay 2 HBAR to 0.0.1234567 for invoice 883"}'
```

## Architecture

```text
User prompt
  ↓
Intent parser (rules now, LLM-ready interface)
  ↓
Policy engine (amount caps, account validation, memo sanitization)
  ↓
Execution adapter
  ├── MockHederaExecutor for demo/CI
  └── HederaSdkExecutor for live testnet
  ↓
Audit receipt + HashScan link
```

## Bounty checklist

- [x] Hedera-based AI agent
- [x] Executes transactions
- [x] Commercial interaction demo
- [x] Uses Hedera Agent Kit ecosystem packages
- [x] Public GitHub repo
- [x] Demo-video friendly CLI/API
- [x] Tests included

## Suggested X demo post

> Built HBarista for the Hedera AI Agent Bounty: an autonomous commerce agent that converts natural language into policy-checked Hedera testnet payments, then returns a HashScan receipt. Repo: <repo-url> #Hedera #AI #HBAR

## Project details for submission form

**Project name:** HBarista — Hedera AI Commerce Agent  
**Description:** A safety-first AI checkout agent that turns natural language payment requests into Hedera testnet transactions with receipts.  
**Implementation details:** TypeScript agent using Hedera SDK, Hedera Agent Kit packages, plugin-style execution adapters, policy/risk layer, CLI, REST API, and full tests.

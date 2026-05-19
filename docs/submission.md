# Submission Pack

## Project name
HBarista — Hedera AI Commerce Agent

## One-line description
A safety-first AI checkout agent that turns natural language payment requests into policy-checked Hedera testnet transactions with receipts.

## Project summary
HBarista demonstrates a realistic commercial interaction on Hedera: a user asks the agent to pay a merchant, contractor, or service provider in plain English, and the agent turns the request into a structured HBAR transfer. Before execution it validates the Hedera account, checks transfer limits, sanitizes the memo, produces a reasoning trace, and only then submits through the Hedera executor.

The project is designed to be demoable without secrets and production-ready with testnet credentials. In mock mode it returns deterministic HashScan-style receipts for video and CI; in live mode it uses `@hiero-ledger/sdk` to submit real Hedera testnet HBAR transfers. It also includes Hedera Agent Kit packages and a dedicated adapter for official Agent Kit tools so the project can mount account, token, and consensus plugins.

## Implementation details
- TypeScript / Node.js agent
- `@hiero-ledger/sdk` live transaction executor
- `@hashgraph/hedera-agent-kit` and `@hashgraph/hedera-agent-kit-langchain` integration adapter
- Commercial-payment intent parser
- Policy engine: amount caps, account validation, memo checks, confirmation gate
- CLI demo, REST API, and test suite
- CI-friendly mock executor for reproducible demos

## Demo video outline
1. Open the repository and show the README + test status.
2. Run `npm run check` to prove build and tests pass.
3. Run `npm run demo` and show the agent parsing a natural language payment.
4. Highlight reasoning trace, policy decision, transaction receipt, and HashScan link.
5. Optional: show `.env.example` and explain live testnet mode.

## X post
Built HBarista for the Hedera AI Agent Bounty: a safety-first commerce agent that converts natural language into policy-checked Hedera payments, then returns a receipt + HashScan link. Includes Hedera SDK, Hedera Agent Kit adapter, CLI/API, and tests. #Hedera #HBAR #AI

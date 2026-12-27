# OrbitPay

Agent micropayment invoices on Stellar: an AI agent issues a memo-tagged
invoice, pays in XLM, and the merchant verifies settlement straight from
Horizon — no payment processor, no API keys.

Built for **Stellar Hacks: Full Orbit** (DoraHacks). Testnet only.

## What it does

1. The agent creates an invoice ID (`ORBIT-…`).
2. The agent pays the merchant in XLM with the invoice ID as the transaction
   memo.
3. The merchant verifies payment by reading the memo, ledger, and payment
   operation back from Horizon.

The memo is the receipt; the ledger is the database.

## How to run

Requirements: Node.js 18+.

```bash
npm install
node orbitpay.mjs
```

No environment variables or secrets are required. Each run generates fresh
payer and merchant testnet accounts, funds them via Friendbot, submits a
1.25 XLM payment carrying an `ORBIT-…` invoice memo, and prints the payer and
merchant public keys, invoice ID, transaction hash, ledger, and the
merchant's XLM balance after settlement.

Web UI (no build step, no server): open `index.html` in a browser to
generate a SEP-7 `web+stellar:pay` payment link and verify any testnet
transaction hash against Horizon.

## Proof it runs on Stellar testnet

- Transaction: `f6b9ce8120bee96529e4af8500e01bf3c17b151d1dcad9ddc1dd01eb63627924`
- Ledger: 6330803 · 2026-12-19T10:54:30Z · successful
- Memo: `ORBIT-MXUAV9CM`
- Payment: 1.2500000 XLM from
  `GAFRHIFYNANBWA3UYR3VSB22PIFAOUKRMNOVPLXEFVHE2ANC3UICCLQP` to
  `GATAGA4GPJDT4VOERR3K4U4ZZXNVJKZ4Y24QYIVHSBY24PRI3INSPNKK`
- Merchant balance after payment: 10001.25 XLM (testnet)

Verify it yourself:
`https://horizon-testnet.stellar.org/transactions/f6b9ce8120bee96529e4af8500e01bf3c17b151d1dcad9ddc1dd01eb63627924`

## Honest scope / not done yet

- QR code rendering: not implemented — the SEP-7 link is generated and
  copyable; QR is next.
- XLM only. USDC/stablecoin support is planned, not implemented.
- Testnet only; no mainnet deployment, no custody, no real funds.
- No database, dashboard, or webhooks — invoice state lives in the memo.

## Who it is for

Developers building agent-payment demos, and small merchants who want a
verifiable, processor-free way to accept machine-initiated payments on
Stellar.

## License

ISC

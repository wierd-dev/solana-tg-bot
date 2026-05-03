# solana-tg-bot

A small Telegram bot for Solana lookups. I built it to learn the
Telegraf framework and to have a personal command-line for quickly
checking SOL price + wallet balances from my phone.

**Not a trading bot.** Read-only — there are no signing keys
anywhere in this codebase. Don't ask it to send transactions; it
can't.

## Commands

| | |
|---|---|
| `/price` | SOL/USD price (via CoinGecko, ~30s cache) |
| `/balance <address>` | SOL balance for any pubkey |
| `/tx <signature>` | summary of a transaction |
| `/help` | command list |

## Setup

1. Talk to [@BotFather](https://t.me/botfather) on Telegram, run
   `/newbot`, save the token it gives you.
2. Copy `.env.example` to `.env` and paste the token in.
3. Optionally set `RPC_URL` if you want to use a custom RPC
   (defaults to `https://api.mainnet-beta.solana.com`).

```bash
yarn install
yarn dev
```

The bot polls Telegram for messages — no webhooks to set up. For
production you'd switch to webhook mode (`bot.launch({ webhook: ... })`)
and host behind nginx or similar.

## Project layout

```
src/
├─ index.ts              entry — wires commands, starts polling
├─ commands/
│  ├─ price.ts           /price → CoinGecko
│  ├─ balance.ts         /balance → RPC getBalance
│  └─ tx.ts              /tx → RPC getTransaction
└─ lib/
   ├─ coingecko.ts       price source w/ in-memory cache
   ├─ rpc.ts             solana web3.js connection wrapper
   └─ format.ts          number/address pretty-printers
```

## Notes / TODOs

- Cache is per-process. For multiple replicas you'd want Redis.
- CoinGecko's free tier is 10-30 req/min depending on weather;
  the cache shields the bot from rate limits at moderate use.
- No persistence layer — every restart forgets everything. That's
  fine for read-only commands but would matter for `/watch` style
  features if I add them.

## License

MIT

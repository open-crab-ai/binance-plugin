# Project Conventions — Binance Financial Trading API Skills

> This file is read by Aider and other convention-aware AI tools.

## Overview

This project provides the `binance` CLI tool wrapping the Binance Financial Trading REST API (9 modules). Install: `npm install -g binance-trader-cli`. It is designed for use by AI coding assistants.

## CLI Usage

```
binance <module> <command> [options]
```

**Modules**: spot, futures, margin, algo, wallet, copy-trading, convert, alpha, institutional-loan

**Parameter naming**: All CLI option names match the Binance API docs exactly — `--symbol`, `--side`, `--type`, `--quantity`, `--price`, etc.

**Public endpoints** (no auth): spot market data (ticker, klines, depth, trades), futures market data (ticker, klines, funding-rate, premium-index)
**Private endpoints** (auth required): spot trading/account, futures trading/account, margin, algo, wallet, copy-trading, convert trading, alpha trading, institutional-loan

## Authentication

Set via `.env` or environment variables:
- `BINANCE_API_KEY`
- `BINANCE_SECRET_KEY`

Use `--testnet` for testnet trading.

## Common Commands

```bash
binance spot ticker --symbol BTCUSDT
binance spot klines --symbol BTCUSDT --interval 1h --limit 24
binance spot account
binance spot order --symbol BTCUSDT --side BUY --type MARKET --quoteOrderQty 100
binance futures order --symbol BTCUSDT --side BUY --type MARKET --quantity 0.01
binance futures leverage --symbol BTCUSDT --leverage 10
binance wallet balance
binance wallet transfer --type MAIN_UMFUTURE --asset USDT --amount 1000
```

## Skill References

Each module has a `SKILL.md` at `skills/binance-<module>/SKILL.md` with full parameter documentation. Always consult the relevant SKILL.md for complete command references.

## Code Structure

- `cli/src/commands/` — One file per module (spot.js, futures.js, etc.)
- `cli/src/utils/auth.js` — HMAC-SHA256 signing (Binance style)
- `cli/src/utils/client.js` — HTTP request wrapper (multi base URL)
- `cli/src/utils/config.js` — Credential loading from .env / env vars
- `skills/` — 9 SKILL.md files for AI discovery

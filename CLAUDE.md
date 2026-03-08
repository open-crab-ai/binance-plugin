# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

This is a **Claude Code plugin** — a collection of CLI-based skills for the Binance REST API (Financial Trading). The project provides 9 skills covering spot trading, USDS-M futures, margin trading, algorithmic orders, wallet management, copy trading, convert, Alpha trading, and institutional loans.

## Architecture

- **cli/** — Node.js CLI binary (`binance`), built with `commander`; source in `cli/src/`, config in `cli/package.json`
- **skills/** — 9 skill definitions (each is a `SKILL.md` with YAML frontmatter + CLI command reference)
- **cli/src/commands/** — One module per API domain (spot, futures, margin, algo, wallet, etc.)
- **cli/src/utils/** — Shared utilities: `auth.js` (HMAC-SHA256 signing), `client.js` (HTTP requests), `config.js` (credential loading)

## Available Skills

| Skill | Purpose | When to Use |
|-------|---------|-------------|
| binance-spot | Spot trading & market data | User asks about spot prices, wants to buy/sell crypto, check account balance, view klines/depth/trades |
| binance-futures | USDS-M Futures trading | User wants futures orders, positions, leverage, funding rates, mark price |
| binance-margin | Margin (leveraged) trading | User wants margin orders, borrow/repay, interest rates, liquidation records |
| binance-algo | Algorithmic trading | User wants TWAP or VP orders for spot or futures |
| binance-wallet | Wallet & asset management | User wants to check balances, deposit/withdraw, transfer between accounts, convert dust |
| binance-copy-trading | Copy trading | User wants lead trader status or symbol whitelist |
| binance-convert | Token conversion | User wants to swap tokens instantly, get quotes, place limit convert orders |
| binance-alpha | Alpha token trading | User wants to trade Alpha tokens, check Alpha prices |
| binance-institutional-loan | Institutional loans | User wants to manage institutional loans, repay, adjust LTV |

## Quick Start

```bash
npm install -g binance-trader-cli   # or: cd cli && npm install && npm link
binance spot ping                          # no auth needed
binance spot ticker --symbol BTCUSDT       # no auth needed
```

## API Authentication

All private endpoints require HMAC-SHA256 signing. Set credentials via `.env` or environment variables:

- `BINANCE_API_KEY`
- `BINANCE_SECRET_KEY`

For testnet, add `--testnet` flag or set `BINANCE_TESTNET=1`.

**Security**: Never log or expose credentials. The `.env` file is in `.gitignore`.

## Common Workflows

**Check Price → Place Order → Monitor**:
`binance-spot` (ticker) → `binance-spot` (order) → `binance-spot` (get-order) → `binance-spot` (account)

**Market Research → Futures Trade**:
`binance-spot` (klines) → `binance-futures` (premium-index) → `binance-futures` (funding-rate) → `binance-futures` (order)

**Fund Management**:
`binance-wallet` (balance) → `binance-wallet` (transfer) → `binance-futures` (balance)

**Margin Trading**:
`binance-margin` (max-borrowable) → `binance-margin` (borrow-repay) → `binance-margin` (order) → `binance-margin` (account)

**Algo Execution**:
`binance-spot` (klines for analysis) → `binance-algo` (futures-twap or spot-twap) → `binance-algo` (futures-open-orders)

## CLI Parameter Convention

All CLI option names match the Binance API parameter names exactly. For example:
- `--symbol` (not `--trading-pair`)
- `--side` (not `--order-side`)
- `--timeInForce` (not `--time-in-force`)

Refer to each skill's `SKILL.md` for the full parameter list, or consult the [Binance API docs](https://developers.binance.com/en/).

# Binance REST API Skills — Agent Instructions

This is a **skill collection** providing 9 skills covering the Binance Financial Trading REST API: spot trading, USDS-M futures, margin trading, algorithmic orders, wallet management, copy trading, convert, Alpha trading, and institutional loans.

## Available Skills

| Skill | Purpose | When to Use |
|-------|---------|-------------|
| binance-spot | Spot trading & market data | User asks about prices, wants to buy/sell crypto on spot, check klines, order book, account balance; user says "what's the BTC price", "buy 100 USDT of ETH", "show me 1h candles", "check my balance" |
| binance-futures | USDS-M Futures trading | User wants futures orders, positions, leverage, funding rates; user says "open a long on BTC", "set leverage to 20x", "what's the funding rate", "show my positions" |
| binance-margin | Margin trading | User wants margin orders, borrow/repay; user says "borrow 1000 USDT", "place a margin buy", "check margin account", "what's the interest rate" |
| binance-algo | Algorithmic trading (TWAP/VP) | User wants algorithmic execution; user says "place a TWAP order", "execute with VP strategy", "split my order over 5 minutes" |
| binance-wallet | Wallet & asset management | User wants balances, deposits, withdrawals, transfers; user says "check my wallet", "transfer to futures", "withdraw USDT", "get deposit address" |
| binance-copy-trading | Copy trading | User wants copy trading info; user says "am I a lead trader", "what symbols can I lead trade" |
| binance-convert | Token conversion (flash swap) | User wants to swap tokens; user says "convert USDT to BTC", "get a quote", "place a limit convert order" |
| binance-alpha | Alpha token trading | User wants to trade Alpha tokens; user says "buy Alpha token", "check Alpha price" |
| binance-institutional-loan | Institutional loans | User wants loan management; user says "check my loan", "repay loan", "adjust collateral" |

## Architecture

- **cli/** — Node.js CLI binary (`binance`), built with `commander`; source in `cli/src/`, config in `cli/package.json`
- **skills/** — 9 skill definitions (each is a `SKILL.md` with YAML frontmatter + CLI command reference)
- **cli/src/commands/** — One module per API domain (spot, futures, margin, algo, wallet, etc.)
- **cli/src/utils/** — Shared utilities (auth/signing, HTTP client, config)

## Skill Discovery

Each skill in `skills/` contains a `SKILL.md` with:

- YAML frontmatter (name, description, metadata)
- Full CLI command reference with parameters and types
- Usage examples (bash)
- Cross-skill workflow documentation

## Setup

```bash
npm install -g binance-trader-cli   # or: cd cli && npm install && npm link
```

Then create a `.env` file in the project root:
```
BINANCE_API_KEY=your-api-key
BINANCE_SECRET_KEY=your-secret-key
```

## CLI Parameter Convention

All CLI option names match the Binance API parameter names exactly (e.g. `--symbol`, `--side`, `--type`, `--quantity`). Refer to each skill's `SKILL.md` for the full parameter list.

## Common Workflows

**Check Price → Place Order → Monitor**:
`binance-spot` (ticker) → `binance-spot` (order) → `binance-spot` (get-order) → `binance-spot` (account)

**Market Research → Futures Trade**:
`binance-spot` (klines) → `binance-futures` (premium-index) → `binance-futures` (funding-rate) → `binance-futures` (order)

**Fund Management**:
`binance-wallet` (balance) → `binance-wallet` (transfer) → `binance-futures` (balance)

**Margin Trading**:
`binance-margin` (max-borrowable) → `binance-margin` (borrow-repay) → `binance-margin` (order)

**Algo Execution**:
`binance-spot` (klines) → `binance-algo` (futures-twap) → `binance-algo` (futures-open-orders)

**Portfolio Review**:
`binance-spot` (account) → `binance-futures` (position-risk) → `binance-wallet` (balance)

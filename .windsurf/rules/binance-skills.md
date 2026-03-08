---
trigger: always
---

# Binance Financial Trading API Skills

You have access to the `binance` CLI tool that wraps the Binance Financial Trading REST API. Install: `npm install -g binance-trader-cli`. Use it to execute trading operations, query market data, manage funds, and more.

## Command Format

```
binance <module> <command> [options]
```

All option names match the Binance API parameter names exactly (e.g. `--symbol`, `--side`, `--type`, `--quantity`).

## Available Modules

| Module | Purpose | Auth Required |
|--------|---------|---------------|
| spot | Spot orders, market data (tickers, klines, depth, trades), account info | Mixed |
| futures | USDS-M Futures orders, positions, leverage, funding rates, mark price | Mixed |
| margin | Margin orders, borrow/repay, interest rates, liquidation records | Yes |
| algo | Algorithmic trading: TWAP and VP orders for spot and futures | Yes |
| wallet | Balances, deposits, withdrawals, transfers, dust conversion, coin info | Yes |
| copy-trading | Lead trader status, symbol whitelist | Yes |
| convert | Flash swap: quotes, accept quotes, limit convert orders | Mixed |
| alpha | Alpha token trading: orders, prices, klines | Mixed |
| institutional-loan | Institutional loans: margin data, repay, LTV adjustment | Yes |

## Quick Examples

```bash
# Market data (no auth)
binance spot ticker --symbol BTCUSDT
binance spot klines --symbol BTCUSDT --interval 1h --limit 24
binance futures premium-index --symbol BTCUSDT

# Trading (auth required)
binance spot account
binance spot order --symbol BTCUSDT --side BUY --type MARKET --quoteOrderQty 100
binance futures order --symbol BTCUSDT --side BUY --type MARKET --quantity 0.01
binance futures leverage --symbol BTCUSDT --leverage 10

# Fund management
binance wallet balance
binance wallet transfer --type MAIN_UMFUTURE --asset USDT --amount 1000
```

## Workflows

- **Research → Trade**: `binance spot ticker` → `binance spot klines` → `binance futures funding-rate` → `binance spot order`
- **Portfolio**: `binance spot account` → `binance futures position-risk` → `binance wallet balance`
- **Futures Setup**: `binance futures leverage` → `binance futures order` → `binance futures position-risk`

## Authentication

Credentials are loaded from `.env` file or environment variables: `BINANCE_API_KEY`, `BINANCE_SECRET_KEY`. Add `--testnet` for testnet trading.

## Skill Details

Each module has a detailed `SKILL.md` in the `skills/` directory with full parameter references. Read `skills/binance-<module>/SKILL.md` for complete documentation.

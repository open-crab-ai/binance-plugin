# GitHub Copilot Instructions — Binance Financial Trading API Skills

This repository provides the `binance` CLI tool wrapping the Binance Financial Trading REST API. Install: `npm install -g binance-trader-cli`. Use it to execute trading operations, query market data, manage funds, and run algorithmic strategies.

## Command Format

```
binance <module> <command> [options]
```

All option names match the Binance API parameter names exactly (e.g. `--symbol`, `--side`, `--type`, `--quantity`). No extra mapping needed.

## Modules

| Module | Purpose | Auth |
|--------|---------|------|
| spot | Spot orders, market data (tickers, klines, depth, trades), account info | Mixed |
| futures | USDS-M Futures orders, positions, leverage, funding rates, mark price | Mixed |
| margin | Margin orders, borrow/repay, interest rates, liquidation records | Yes |
| algo | Algorithmic trading: TWAP and VP orders for spot and futures | Yes |
| wallet | Balances, deposits, withdrawals, transfers, dust conversion, coin info | Yes |
| copy-trading | Lead trader status, symbol whitelist | Yes |
| convert | Flash swap: quotes, accept quotes, limit convert orders | Mixed |
| alpha | Alpha token trading: orders, prices, klines | Mixed |
| institutional-loan | Institutional loans: margin data, repay, LTV adjustment | Yes |

## Common Commands

```bash
# Market data (no auth)
binance spot ticker --symbol BTCUSDT
binance spot klines --symbol BTCUSDT --interval 1h --limit 24
binance futures premium-index --symbol BTCUSDT
binance futures funding-rate --symbol BTCUSDT

# Trading (auth required)
binance spot account
binance spot order --symbol BTCUSDT --side BUY --type MARKET --quoteOrderQty 100
binance futures order --symbol BTCUSDT --side BUY --type MARKET --quantity 0.01
binance futures leverage --symbol BTCUSDT --leverage 10

# Fund management
binance wallet balance
binance wallet transfer --type MAIN_UMFUTURE --asset USDT --amount 1000

# Algo trading
binance algo futures-twap --symbol BTCUSDT --side BUY --quantity 1 --duration 300
```

## Authentication

Credentials are loaded from `.env` file or environment variables:
- `BINANCE_API_KEY`
- `BINANCE_SECRET_KEY`

Add `--testnet` flag for testnet trading.

## Detailed References

Each module has a detailed skill file at `skills/binance-<module>/SKILL.md` with full parameter documentation. Consult these files for complete command references.

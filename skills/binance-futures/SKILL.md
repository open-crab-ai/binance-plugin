---
name: binance-futures
description: "Use this skill when users want USDS-Margined Futures trading on Binance: place/cancel futures orders, check positions, set leverage/margin type, view funding rates, mark price, open interest, futures klines, or account balance. For spot trading, use binance-spot. For margin, use binance-margin."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/derivatives"
---

# Binance Futures CLI

40+ commands for USDS-Margined Futures: orders, positions, leverage, margin, funding rates, market data, and account management.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`
3. **No auth needed** for market data commands (ticker, klines, depth, funding-rate, open-interest, etc.)

## Skill Routing

- For spot trading → use `binance-spot`
- For margin trading → use `binance-margin`
- For algo orders (TWAP/VP) → use `binance-algo`
- For wallet/transfers → use `binance-wallet`

## Commands

### Market Data (No Auth)

```bash
# Futures price
binance futures ticker --symbol BTCUSDT

# 24h statistics
binance futures ticker-24hr --symbol BTCUSDT

# Klines
binance futures klines --symbol BTCUSDT --interval 1h --limit 24

# Order book
binance futures depth --symbol BTCUSDT --limit 20

# Mark price and funding rate
binance futures premium-index --symbol BTCUSDT

# Funding rate history
binance futures funding-rate --symbol BTCUSDT --limit 10

# Funding rate info for all symbols
binance futures funding-info

# Open interest
binance futures open-interest --symbol BTCUSDT

# Best bid/ask
binance futures book-ticker --symbol BTCUSDT

# Exchange info
binance futures exchange-info

# Connectivity test
binance futures ping
```

### Place Orders (Auth Required)

```bash
# Market long
binance futures order --symbol BTCUSDT --side BUY --type MARKET --quantity 0.01

# Limit long
binance futures order --symbol BTCUSDT --side BUY --type LIMIT --timeInForce GTC --quantity 0.01 --price 60000

# Market short (hedge mode)
binance futures order --symbol BTCUSDT --side SELL --type MARKET --quantity 0.01 --positionSide SHORT

# Stop market
binance futures order --symbol BTCUSDT --side SELL --type STOP_MARKET --stopPrice 58000 --closePosition true

# Take profit market
binance futures order --symbol BTCUSDT --side SELL --type TAKE_PROFIT_MARKET --stopPrice 75000 --closePosition true

# Trailing stop
binance futures order --symbol BTCUSDT --side SELL --type TRAILING_STOP_MARKET --callbackRate 2 --quantity 0.01

# Batch orders (JSON)
binance futures batch-orders --batchOrders '[{"symbol":"BTCUSDT","side":"BUY","type":"LIMIT","timeInForce":"GTC","quantity":"0.01","price":"60000"}]'
```

### Cancel Orders

```bash
binance futures cancel-order --symbol BTCUSDT --orderId 123456
binance futures cancel-all-orders --symbol BTCUSDT
binance futures cancel-batch-orders --symbol BTCUSDT --orderIdList 123,456,789
binance futures countdown-cancel-all --symbol BTCUSDT --countdownTime 30000
```

### Query Orders

```bash
binance futures get-order --symbol BTCUSDT --orderId 123456
binance futures open-orders --symbol BTCUSDT
binance futures all-orders --symbol BTCUSDT --limit 100
binance futures user-trades --symbol BTCUSDT
binance futures force-orders --symbol BTCUSDT
```

### Account & Positions

```bash
# Account balance
binance futures balance

# Full account info
binance futures account

# Position info
binance futures position-risk
binance futures position-risk --symbol BTCUSDT

# Income history (PnL, funding, commission)
binance futures income --symbol BTCUSDT --incomeType REALIZED_PNL
```

### Leverage & Margin

```bash
# Set leverage
binance futures leverage --symbol BTCUSDT --leverage 10

# Set margin type
binance futures margin-type --symbol BTCUSDT --marginType ISOLATED

# Adjust isolated margin
binance futures position-margin --symbol BTCUSDT --amount 10 --type 1

# Position margin history
binance futures position-margin-history --symbol BTCUSDT

# Leverage brackets
binance futures leverage-bracket --symbol BTCUSDT

# Commission rate
binance futures commission-rate --symbol BTCUSDT
```

### Position Mode

```bash
# Get current mode
binance futures position-side-dual

# Set hedge mode
binance futures set-position-side --dualSidePosition true

# Set one-way mode
binance futures set-position-side --dualSidePosition false

# Multi-assets mode
binance futures multi-assets-margin
binance futures set-multi-assets-margin --multiAssetsMargin true
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--symbol` | Futures symbol, e.g. `BTCUSDT` |
| `--side` | `BUY` or `SELL` |
| `--type` | `LIMIT`, `MARKET`, `STOP`, `STOP_MARKET`, `TAKE_PROFIT`, `TAKE_PROFIT_MARKET`, `TRAILING_STOP_MARKET` |
| `--positionSide` | `BOTH` (one-way), `LONG`, `SHORT` (hedge mode) |
| `--quantity` | Order quantity in contracts |
| `--leverage` | Leverage value (1-125) |
| `--marginType` | `ISOLATED` or `CROSSED` |
| `--callbackRate` | Trailing stop callback rate (%) |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

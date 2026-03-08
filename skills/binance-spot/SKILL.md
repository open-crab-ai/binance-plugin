---
name: binance-spot
description: "Use this skill when users want spot trading on Binance: place/cancel/amend orders, check market data (prices, klines, order book, trades), view account info, or get exchange rules. For futures trading, use binance-futures. For margin trading, use binance-margin. For wallet/transfers, use binance-wallet."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/binance-spot-api-docs/rest-api"
---

# Binance Spot CLI

28+ commands for spot trading and market data: orders, account info, tickers, klines, depth, trades, and more.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials** (for trading/account): Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`
3. **No auth needed** for market data commands (ticker, klines, depth, trades, exchange-info, ping, time)

## Skill Routing

- For futures trading → use `binance-futures`
- For margin trading → use `binance-margin`
- For algo orders (TWAP/VP) → use `binance-algo`
- For wallet/transfers/deposits/withdrawals → use `binance-wallet`
- For convert/flash swap → use `binance-convert`

## Commands

### Market Data (No Auth)

```bash
# Get latest price
binance spot ticker --symbol BTCUSDT

# Get multiple prices
binance spot ticker --symbols BTC USDT,ETHUSDT

# 24h statistics
binance spot ticker-24hr --symbol BTCUSDT

# Candlestick/kline data
binance spot klines --symbol BTCUSDT --interval 1h --limit 24

# Order book depth
binance spot depth --symbol BTCUSDT --limit 20

# Recent trades
binance spot trades --symbol BTCUSDT --limit 100

# Aggregate trades
binance spot agg-trades --symbol BTCUSDT --limit 500

# Average price
binance spot avg-price --symbol BTCUSDT

# Best bid/ask
binance spot book-ticker --symbol BTCUSDT

# Exchange info / trading rules
binance spot exchange-info --symbol BTCUSDT

# Connectivity test
binance spot ping

# Server time
binance spot time
```

### Place Orders (Auth Required)

```bash
# Market buy with quote quantity (buy $100 worth of BTC)
binance spot order --symbol BTCUSDT --side BUY --type MARKET --quoteOrderQty 100

# Market sell
binance spot order --symbol BTCUSDT --side SELL --type MARKET --quantity 0.001

# Limit buy
binance spot order --symbol BTCUSDT --side BUY --type LIMIT --timeInForce GTC --quantity 0.001 --price 60000

# Stop-loss
binance spot order --symbol BTCUSDT --side SELL --type STOP_LOSS_LIMIT --timeInForce GTC --quantity 0.001 --price 58000 --stopPrice 59000

# Take-profit
binance spot order --symbol BTCUSDT --side SELL --type TAKE_PROFIT_LIMIT --timeInForce GTC --quantity 0.001 --price 75000 --stopPrice 74000

# Test order (validates but doesn't submit)
binance spot test-order --symbol BTCUSDT --side BUY --type MARKET --quoteOrderQty 100
```

### Cancel Orders

```bash
# Cancel by order ID
binance spot cancel-order --symbol BTCUSDT --orderId 123456

# Cancel by client order ID
binance spot cancel-order --symbol BTCUSDT --origClientOrderId myOrder001

# Cancel all open orders on a symbol
binance spot cancel-all-orders --symbol BTCUSDT

# Cancel and replace
binance spot cancel-replace --symbol BTCUSDT --side BUY --type LIMIT --cancelReplaceMode STOP_ON_FAILURE --cancelOrderId 123456 --quantity 0.001 --price 61000 --timeInForce GTC
```

### Query Orders

```bash
# Get order status
binance spot get-order --symbol BTCUSDT --orderId 123456

# All open orders
binance spot open-orders
binance spot open-orders --symbol BTCUSDT

# All orders (history)
binance spot all-orders --symbol BTCUSDT --limit 100

# Trade history
binance spot my-trades --symbol BTCUSDT --limit 50

# Order rate limit usage
binance spot rate-limit-order
```

### Account

```bash
# Account info and balances
binance spot account

# Account without zero balances
binance spot account --omitZeroBalances

# Commission rates
binance spot commission --symbol BTCUSDT
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--symbol` | Trading pair, e.g. `BTCUSDT`, `ETHUSDT` |
| `--side` | `BUY` or `SELL` |
| `--type` | `LIMIT`, `MARKET`, `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`, `LIMIT_MAKER` |
| `--timeInForce` | `GTC` (Good Til Canceled), `IOC` (Immediate or Cancel), `FOK` (Fill or Kill) |
| `--quantity` | Order quantity in base asset |
| `--quoteOrderQty` | Order quantity in quote asset (for MARKET orders) |
| `--price` | Limit price |
| `--stopPrice` | Trigger price for stop orders |
| `--interval` | Kline interval: `1s,1m,3m,5m,15m,30m,1h,2h,4h,6h,8h,12h,1d,3d,1w,1M` |

## Response Format

All responses are JSON. Successful responses contain the data directly. Error responses:
```json
{ "code": -1121, "msg": "Invalid symbol." }
```

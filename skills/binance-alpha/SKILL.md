---
name: binance-alpha
description: "Use this skill when users want to trade Alpha tokens on Binance: place Alpha orders, check Alpha token prices, view klines, or query Alpha account and order history. For regular spot trading, use binance-spot."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/alpha/change-log"
---

# Binance Alpha Trading CLI

7 commands for Alpha token trading: orders, prices, klines, account info, and order history.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`

## Skill Routing

- For regular spot trading → use `binance-spot`
- For wallet/transfers → use `binance-wallet`

## Commands

### Market Data

```bash
# Alpha exchange info
binance alpha exchange-info

# Alpha token price
binance alpha ticker --symbol TOKENUSDT

# Alpha klines
binance alpha klines --symbol TOKENUSDT --interval 1h --limit 24
```

### Trading

```bash
# Place Alpha market order
binance alpha order --symbol TOKENUSDT --side BUY --type MARKET --quoteOrderQty 100

# Sell Alpha tokens
binance alpha order --symbol TOKENUSDT --side SELL --type MARKET --quantity 1000
```

### Query

```bash
# Get order status
binance alpha get-order --orderId 123456

# All orders
binance alpha all-orders --symbol TOKENUSDT

# Account info
binance alpha account
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--symbol` | Alpha token pair, e.g. `TOKENUSDT` |
| `--side` | `BUY` or `SELL` |
| `--type` | Order type: `MARKET` |
| `--quantity` | Quantity in base asset |
| `--quoteOrderQty` | Quantity in quote asset |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

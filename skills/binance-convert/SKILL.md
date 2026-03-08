---
name: binance-convert
description: "Use this skill when users want to convert/swap tokens on Binance: get quotes, accept quotes, place limit convert orders, check convert history, or view convertible pairs. For regular spot trading, use binance-spot."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/convert/change-log"
---

# Binance Convert CLI

9 commands for token conversion: quotes, orders, limit orders, and trade history.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`

## Skill Routing

- For spot trading → use `binance-spot`
- For wallet/transfers → use `binance-wallet`

## Commands

### Exchange Info

```bash
# Get all convertible pairs
binance convert exchange-info

# Specific pair
binance convert exchange-info --fromAsset BTC --toAsset USDT

# Asset precision info
binance convert asset-info
```

### Instant Convert (Quote → Accept)

```bash
# Step 1: Get a quote (specify from amount)
binance convert get-quote --fromAsset USDT --toAsset BTC --fromAmount 100

# Step 1 alt: Get a quote (specify to amount)
binance convert get-quote --fromAsset USDT --toAsset BTC --toAmount 0.001

# Step 2: Accept the quote
binance convert accept-quote --quoteId QUOTE_ID_FROM_STEP_1

# Check order status
binance convert order-status --orderId ORDER_ID
```

### Limit Convert Orders

```bash
# Place limit convert order
binance convert limit-order --baseAsset BTC --quoteAsset USDT --limitPrice 60000 --side BUY --baseAmount 0.001 --expiredType 7_D

# Cancel limit order
binance convert cancel-limit --orderId 123456

# Query open limit orders
binance convert open-limit-orders
```

### Trade History

```bash
# Get convert trade flow
binance convert trade-flow --startTime 1700000000000 --endTime 1700100000000
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--fromAsset` | Source asset, e.g. `USDT` |
| `--toAsset` | Target asset, e.g. `BTC` |
| `--fromAmount` | Amount of source asset to convert |
| `--toAmount` | Desired amount of target asset |
| `--quoteId` | Quote ID from get-quote response |
| `--limitPrice` | Price for limit convert orders |
| `--expiredType` | Limit order expiry: `1_D`, `3_D`, `7_D`, `30_D` |
| `--walletType` | `SPOT` or `FUNDING` |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

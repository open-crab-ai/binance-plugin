---
name: binance-margin
description: "Use this skill when users want margin (leveraged) trading on Binance: place margin orders, borrow/repay assets, check margin account, view interest rates, liquidation records, or margin pair info. For spot trading, use binance-spot. For futures, use binance-futures."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/margin_trading/Introduction"
---

# Binance Margin CLI

25+ commands for margin trading: orders, borrow/repay, account info, interest, liquidation, and reference data.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`
3. **Margin account must be enabled** on your Binance account

## Skill Routing

- For spot trading → use `binance-spot`
- For futures trading → use `binance-futures`
- For wallet/transfers → use `binance-wallet`
- For algo orders → use `binance-algo`

## Commands

### Place Orders

```bash
# Cross margin market buy
binance margin order --symbol BTCUSDT --side BUY --type MARKET --quantity 0.001

# Isolated margin limit buy
binance margin order --symbol BTCUSDT --side BUY --type LIMIT --isIsolated TRUE --quantity 0.001 --price 60000 --timeInForce GTC

# Auto borrow and repay
binance margin order --symbol BTCUSDT --side BUY --type MARKET --quantity 0.001 --sideEffectType AUTO_BORROW_REPAY
```

### Cancel Orders

```bash
binance margin cancel-order --symbol BTCUSDT --orderId 123456
binance margin cancel-all-orders --symbol BTCUSDT
```

### Query Orders

```bash
binance margin get-order --symbol BTCUSDT --orderId 123456
binance margin open-orders --symbol BTCUSDT
binance margin all-orders --symbol BTCUSDT
binance margin my-trades --symbol BTCUSDT
```

### Borrow / Repay

```bash
# Borrow (cross)
binance margin borrow-repay --asset USDT --isIsolated FALSE --symbol BTCUSDT --amount 1000 --type BORROW

# Repay (cross)
binance margin borrow-repay --asset USDT --isIsolated FALSE --symbol BTCUSDT --amount 1000 --type REPAY

# Borrow (isolated)
binance margin borrow-repay --asset USDT --isIsolated TRUE --symbol BTCUSDT --amount 500 --type BORROW

# Borrow/repay records
binance margin borrow-repay-records --type BORROW
binance margin borrow-repay-records --type REPAY --asset USDT
```

### Account

```bash
# Cross margin account
binance margin account

# Isolated margin account
binance margin isolated-account
binance margin isolated-account --symbols BTCUSDT,ETHUSDT

# Max borrowable
binance margin max-borrowable --asset USDT

# Max transferable
binance margin max-transferable --asset USDT
```

### Interest & Liquidation

```bash
binance margin interest-history --asset USDT
binance margin interest-rate-history --asset USDT
binance margin force-liquidation
```

### Reference Data

```bash
binance margin all-assets
binance margin all-pairs
binance margin isolated-all-pairs
binance margin cross-margin-data
binance margin isolated-margin-data --symbol BTCUSDT
binance margin isolated-margin-tier --symbol BTCUSDT
```

### Small Liability

```bash
binance margin small-liability
binance margin small-liability-exchange --assetNames BTC,ETH
binance margin small-liability-history
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--symbol` | Trading pair, e.g. `BTCUSDT` |
| `--isIsolated` | `TRUE` for isolated margin, `FALSE` for cross margin |
| `--sideEffectType` | `NO_SIDE_EFFECT`, `MARGIN_BUY`, `AUTO_REPAY`, `AUTO_BORROW_REPAY` |
| `--asset` | Asset for borrow/repay, e.g. `USDT`, `BTC` |
| `--type` | For borrow-repay: `BORROW` or `REPAY` |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

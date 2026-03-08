---
name: binance-algo
description: "Use this skill when users want algorithmic order execution on Binance: TWAP and VP (Volume Participation) orders for both spot and futures. For regular orders, use binance-spot or binance-futures. For margin orders, use binance-margin."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/algo/change-log"
---

# Binance Algo Trading CLI

12 commands for algorithmic trading: TWAP and VP orders for both spot and futures markets.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`

## Skill Routing

- For regular spot orders → use `binance-spot`
- For regular futures orders → use `binance-futures`
- For margin orders → use `binance-margin`

## Commands

### Futures TWAP

```bash
# Place futures TWAP order
binance algo futures-twap --symbol BTCUSDT --side BUY --quantity 1 --duration 300

# With limit price and position side
binance algo futures-twap --symbol BTCUSDT --side BUY --quantity 1 --duration 600 --limitPrice 65000 --positionSide LONG
```

### Futures VP (Volume Participation)

```bash
# Place futures VP order
binance algo futures-vp --symbol BTCUSDT --side BUY --quantity 1 --urgency LOW

# With limit price
binance algo futures-vp --symbol BTCUSDT --side SELL --quantity 0.5 --urgency HIGH --limitPrice 70000 --positionSide SHORT
```

### Spot TWAP

```bash
# Place spot TWAP order
binance algo spot-twap --symbol BTCUSDT --side BUY --quantity 0.1 --duration 300

# With limit price
binance algo spot-twap --symbol BTCUSDT --side BUY --quantity 0.1 --duration 600 --limitPrice 65000
```

### Cancel Algo Orders

```bash
# Cancel futures algo order
binance algo futures-cancel --algoId 123456

# Cancel spot algo order
binance algo spot-cancel --algoId 789012
```

### Query Algo Orders

```bash
# Open futures algo orders
binance algo futures-open-orders

# Historical futures algo orders
binance algo futures-historical-orders --symbol BTCUSDT

# Futures algo sub-orders
binance algo futures-sub-orders --algoId 123456

# Open spot algo orders
binance algo spot-open-orders

# Historical spot algo orders
binance algo spot-historical-orders --symbol BTCUSDT

# Spot algo sub-orders
binance algo spot-sub-orders --algoId 789012
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--symbol` | Trading pair, e.g. `BTCUSDT` |
| `--side` | `BUY` or `SELL` |
| `--quantity` | Order quantity |
| `--duration` | TWAP duration in seconds |
| `--urgency` | VP urgency: `LOW`, `MEDIUM`, `HIGH` |
| `--limitPrice` | Maximum/minimum execution price |
| `--positionSide` | `BOTH`, `LONG`, `SHORT` (futures only) |
| `--algoId` | Algo order ID for cancel/query |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

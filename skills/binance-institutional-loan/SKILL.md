---
name: binance-institutional-loan
description: "Use this skill when users want to manage institutional loans on Binance: view margin data, check ongoing orders, repay loans, adjust LTV, or query borrow/repay/LTV history. For regular margin trading, use binance-margin."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/institutional_loan/Introduction"
---

# Binance Institutional Loan CLI

7 commands for institutional loan management: margin data, orders, repayment, LTV adjustment, and history.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`

## Skill Routing

- For regular margin trading → use `binance-margin`
- For wallet/transfers → use `binance-wallet`

## Commands

### Margin Data

```bash
# Get margin data (collateral ratios, limits)
binance institutional-loan margin-data
binance institutional-loan margin-data --loanCoin USDT --collateralCoin BTC
```

### Ongoing Orders

```bash
# Get ongoing loan orders
binance institutional-loan ongoing-orders
binance institutional-loan ongoing-orders --loanCoin USDT
```

### Repay

```bash
# Repay loan
binance institutional-loan repay --orderId 123456 --amount 1000
```

### Adjust LTV

```bash
# Add collateral (reduce LTV)
binance institutional-loan adjust-ltv --orderId 123456 --amount 0.1 --direction ADDITIONAL

# Reduce collateral (increase LTV)
binance institutional-loan adjust-ltv --orderId 123456 --amount 0.05 --direction REDUCED
```

### History

```bash
# Repay history
binance institutional-loan repay-history --loanCoin USDT

# LTV adjustment history
binance institutional-loan ltv-history --orderId 123456

# Borrow history
binance institutional-loan borrow-history --loanCoin USDT
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--orderId` | Loan order ID |
| `--loanCoin` | Loan asset, e.g. `USDT`, `BUSD` |
| `--collateralCoin` | Collateral asset, e.g. `BTC`, `ETH` |
| `--amount` | Amount for repay or LTV adjustment |
| `--direction` | LTV adjustment: `ADDITIONAL` (add collateral) or `REDUCED` (remove collateral) |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

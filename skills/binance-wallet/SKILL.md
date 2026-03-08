---
name: binance-wallet
description: "Use this skill when users want to manage their Binance wallet: check balances, deposit/withdraw crypto, transfer between accounts, view coin info, convert dust to BNB, get account snapshots, or check API permissions. For trading, use binance-spot, binance-futures, or binance-margin."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/wallet/change-log"
---

# Binance Wallet CLI

20+ commands for wallet management: balances, deposits, withdrawals, transfers, dust conversion, and account info.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`

## Skill Routing

- For spot trading → use `binance-spot`
- For futures trading → use `binance-futures`
- For margin trading → use `binance-margin`
- For convert/flash swap → use `binance-convert`

## Commands

### Balances

```bash
# Wallet balance overview
binance wallet balance

# Spot account assets
binance wallet user-asset

# Specific asset
binance wallet user-asset --asset BTC --needBtcValuation true

# Funding wallet
binance wallet funding-asset

# Asset detail
binance wallet asset-detail --asset BTC
```

### Deposits

```bash
# Get deposit address
binance wallet deposit-address --coin BTC
binance wallet deposit-address --coin USDT --network TRX

# Deposit address list
binance wallet deposit-address-list --coin USDT

# Deposit history
binance wallet deposit-history
binance wallet deposit-history --coin BTC --status 1
```

### Withdrawals

```bash
# Withdraw
binance wallet withdraw --coin USDT --address TRC20_ADDRESS --amount 100 --network TRX

# Withdraw history
binance wallet withdraw-history
binance wallet withdraw-history --coin USDT

# Withdraw quota
binance wallet withdraw-quota
```

### Transfers

```bash
# Transfer from spot to futures
binance wallet transfer --type MAIN_UMFUTURE --asset USDT --amount 1000

# Transfer from futures to spot
binance wallet transfer --type UMFUTURE_MAIN --asset USDT --amount 500

# Transfer to funding
binance wallet transfer --type MAIN_FUNDING --asset USDT --amount 200

# Transfer history
binance wallet transfer-history --type MAIN_UMFUTURE
```

### Dust Conversion

```bash
# Check convertible dust assets
binance wallet dust-btc

# Convert dust to BNB
binance wallet dust --asset SHIB,DOGE,PEPE

# Dust conversion log
binance wallet dust-log
```

### Coin Info

```bash
# All coins info (networks, fees, limits)
binance wallet all-coins

# Trade fee rates
binance wallet trade-fee --symbol BTCUSDT

# Delist schedule
binance wallet delist-schedule
```

### Account Info

```bash
# Account snapshot
binance wallet account-snapshot --type SPOT
binance wallet account-snapshot --type FUTURES

# Account info (VIP level, margin/futures status)
binance wallet account-info

# API key permissions
binance wallet api-restrictions

# System status
binance wallet system-status
```

## Transfer Types

| Type | Description |
|------|-------------|
| `MAIN_UMFUTURE` | Spot → USDS-M Futures |
| `UMFUTURE_MAIN` | USDS-M Futures → Spot |
| `MAIN_FUNDING` | Spot → Funding |
| `FUNDING_MAIN` | Funding → Spot |
| `MAIN_MARGIN` | Spot → Cross Margin |
| `MARGIN_MAIN` | Cross Margin → Spot |
| `FUNDING_UMFUTURE` | Funding → USDS-M Futures |
| `UMFUTURE_FUNDING` | USDS-M Futures → Funding |

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

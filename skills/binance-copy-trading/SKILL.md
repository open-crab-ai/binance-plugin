---
name: binance-copy-trading
description: "Use this skill when users want to check copy trading status on Binance: view lead trader status or get the futures lead trading symbol whitelist. For regular futures trading, use binance-futures."
license: Apache-2.0
metadata:
  author: binance-skills
  version: "1.0.0"
  homepage: "https://developers.binance.com/docs/copy_trading/change-log"
---

# Binance Copy Trading CLI

2 commands for copy trading: lead symbol whitelist and user status.

## Pre-flight Checks

1. **Confirm installed**: Run `which binance`. If not found: `npm install -g binance-trader-cli` or `cd <project-root>/cli && npm install && npm link`
2. **API credentials**: Set `BINANCE_API_KEY` and `BINANCE_SECRET_KEY` in `.env`

## Skill Routing

- For futures trading → use `binance-futures`
- For spot trading → use `binance-spot`

## Commands

### Lead Trading Symbol Whitelist

```bash
# Get futures lead trading symbol whitelist
binance copy-trading lead-symbol
```

### User Status

```bash
# Get futures lead trader status
binance copy-trading user-status
```

## Response Format

All responses are JSON. Error responses include `code` and `msg` fields.

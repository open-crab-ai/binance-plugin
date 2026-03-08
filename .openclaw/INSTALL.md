# Binance Skills for OpenClaw — ClawHub Marketplace

## Install from ClawHub

In OpenClaw, search for `binance-skills` in the ClawHub marketplace, or install directly:

```bash
# Install all 9 Binance skills from ClawHub
openclaw skills install binance-skills
```

After installation, configure your API credentials:

```bash
export BINANCE_API_KEY="your-api-key"
export BINANCE_SECRET_KEY="your-secret-key"
```

Then start chatting:

```
> What's the current BTC price?
> Check my account balance
> Buy 100 USDT worth of BTC at market price
```

## Available Skills

| Skill | When to Use |
|-------|-------------|
| `binance-spot` | Spot trading: orders, market data (tickers, klines, depth), account info |
| `binance-futures` | USDS-M Futures: orders, positions, leverage, funding rates, mark price |
| `binance-margin` | Margin trading: orders, borrow/repay, interest, liquidation |
| `binance-algo` | Algorithmic trading: TWAP and VP orders for spot and futures |
| `binance-wallet` | Wallet: balances, deposits, withdrawals, transfers, dust conversion |
| `binance-copy-trading` | Copy trading: lead trader status, symbol whitelist |
| `binance-convert` | Convert: flash swap, quotes, limit convert orders |
| `binance-alpha` | Alpha token trading: orders, prices, klines |
| `binance-institutional-loan` | Institutional loans: margin data, repay, LTV adjustment |

## Manual Installation (Alternative)

If you prefer to install from source:

```bash
# Clone
git clone https://github.com/open-crab-ai/binance-skills ~/.openclaw/skills/binance-skills

# Install CLI
npm install -g binance-trader-cli
# Or from source: cd ~/.openclaw/skills/binance-skills/cli && npm install && npm link

# Configure credentials
cat > ~/.openclaw/skills/binance-skills/.env << 'EOF'
BINANCE_API_KEY=your-api-key
BINANCE_SECRET_KEY=your-secret-key
EOF
```

Restart OpenClaw to discover the skills.

## Usage Tips

- All CLI option names match the Binance API parameter names exactly (e.g. `--symbol`, `--side`, `--type`)
- Public endpoints (spot/futures market data) work without API credentials
- Add `--testnet` flag for testnet trading
- Each skill's `SKILL.md` contains the full command reference with all parameters

## Updating

```bash
openclaw skills update binance-skills
```

Or if installed from source:

```bash
cd ~/.openclaw/skills/binance-skills && git pull
npm install -g binance-trader-cli   # or: cd cli && npm install
```

## Uninstalling

```bash
openclaw skills remove binance-skills
```

Or if installed manually:

```bash
npm uninstall -g binance-trader-cli
rm -rf ~/.openclaw/skills/binance-skills
```

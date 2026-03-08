# Installing Binance Skills for Codex CLI

Enable Binance Financial Trading API skills in Codex via native skill discovery. Clone, install the CLI, and symlink.

## Prerequisites

- Git
- Node.js >= 18
- Binance API credentials from [Binance API Management](https://www.binance.com/en/my/settings/api-management)

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/open-crab-ai/binance-skills ~/.codex/binance-skills
   ```

2. **Install the CLI:**

   ```bash
   npm install -g binance-trader-cli
   ```
   Or from source: `cd ~/.codex/binance-skills/cli && npm install && npm link`

3. **Create the skills symlink:**

   Codex discovers skills from `~/.agents/skills/`. Create a symlink so it finds the Binance skills:

   ```bash
   mkdir -p ~/.agents/skills
   ln -s ~/.codex/binance-skills/skills ~/.agents/skills/binance-skills
   ```

   **Windows (PowerShell):**

   ```powershell
   New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.agents\skills"
   cmd /c mklink /J "$env:USERPROFILE\.agents\skills\binance-skills" "$env:USERPROFILE\.codex\binance-skills\skills"
   ```

4. **Configure API credentials:**

   Create `~/.codex/binance-skills/.env`:

   ```
   BINANCE_API_KEY=your-api-key
   BINANCE_SECRET_KEY=your-secret-key
   ```

   Alternatively, export them as environment variables before launching Codex.

5. **Restart Codex** (quit and relaunch the CLI) to discover the skills.

## Verify

```bash
# Check symlink
ls -la ~/.agents/skills/binance-skills

# Test CLI (no auth needed)
binance spot ping
binance spot ticker --symbol BTCUSDT
```

You should see 9 skill directories and get valid API responses.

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

## Usage Tips

- All CLI option names match the Binance API parameter names exactly (e.g. `--symbol`, `--side`, `--type`)
- Public endpoints (spot/futures market data) work without API credentials
- Add `--testnet` flag for testnet trading
- Each skill's `SKILL.md` contains the full command reference with all parameters

## Updating

```bash
cd ~/.codex/binance-skills && git pull
npm install -g binance-trader-cli   # or: cd cli && npm install
```

Skills update instantly through the symlink — no need to restart Codex.

## Uninstalling

```bash
rm ~/.agents/skills/binance-skills
npm uninstall -g binance-trader-cli
```

Optionally delete the clone:

```bash
rm -rf ~/.codex/binance-skills
```

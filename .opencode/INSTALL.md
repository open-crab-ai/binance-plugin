# Installing Binance Skills for OpenCode

## Prerequisites

- [OpenCode.ai](https://opencode.ai) installed
- Git installed
- Node.js >= 18
- Binance API credentials from [Binance API Management](https://www.binance.com/en/my/settings/api-management)

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/open-crab-ai/binance-skills ~/.config/opencode/binance-skills
```

### 2. Install the CLI

```bash
npm install -g binance-trader-cli
```
Or from source: `cd ~/.config/opencode/binance-skills/cli && npm install && npm link`

### 3. Register the Plugin

Create a symlink so OpenCode discovers the plugin on startup:

```bash
mkdir -p ~/.config/opencode/plugins
rm -f ~/.config/opencode/plugins/binance-skills.js
ln -s ~/.config/opencode/binance-skills/.opencode/plugins/binance-skills.js ~/.config/opencode/plugins/binance-skills.js
```

The plugin injects skill context into OpenCode's system prompt, enabling automatic skill routing.

### 4. Symlink Skills

Create a symlink so OpenCode's native `skill` tool discovers the skills:

```bash
mkdir -p ~/.config/opencode/skills
rm -rf ~/.config/opencode/skills/binance-skills
ln -s ~/.config/opencode/binance-skills/skills ~/.config/opencode/skills/binance-skills
```

### 5. Configure API Credentials

Create `~/.config/opencode/binance-skills/.env`:

```
BINANCE_API_KEY=your-api-key
BINANCE_SECRET_KEY=your-secret-key
```

Alternatively, export them as environment variables before launching OpenCode.

### 6. Restart OpenCode

Restart OpenCode. The plugin will automatically inject skill context into the system prompt.

Verify by asking:

```
> What's the current BTC price?
> Check my account balance
> Show me ETH 1h candles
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

## Loading a Skill Manually

Use OpenCode's native `skill` tool to load a specific skill:

```
use skill tool to load binance-skills/binance-spot
use skill tool to load binance-skills/binance-futures
```

## Usage Tips

- All CLI option names match the Binance API parameter names exactly (e.g. `--symbol`, `--side`, `--type`)
- Public endpoints (spot/futures market data) work without API credentials
- Add `--testnet` flag for testnet trading
- Each skill's `SKILL.md` contains the full command reference with all parameters

## Updating

```bash
cd ~/.config/opencode/binance-skills && git pull
npm install -g binance-trader-cli   # or: cd cli && npm install
```

Skills update instantly through the symlinks.

## Troubleshooting

### Plugin not loading

1. Check plugin symlink: `ls -l ~/.config/opencode/plugins/binance-skills.js`
2. Check source exists: `ls ~/.config/opencode/binance-skills/.opencode/plugins/binance-skills.js`
3. Check OpenCode logs for errors
4. Make sure you restarted OpenCode after creating the symlink

### Skills not found

1. Check skills symlink: `ls -l ~/.config/opencode/skills/binance-skills`
2. Verify it points to: `~/.config/opencode/binance-skills/skills`
3. Use `skill` tool in OpenCode to list discovered skills

### CLI not found

1. Verify install: `which binance`
2. Re-install: `npm install -g binance-trader-cli` or `cd ~/.config/opencode/binance-skills/cli && npm install && npm link`
3. Make sure `~/.local/bin` or npm global bin is in your `PATH`

### Authentication errors

1. Verify `.env` file exists: `cat ~/.config/opencode/binance-skills/.env`
2. Check credentials are correct at [Binance API Management](https://www.binance.com/en/my/settings/api-management)
3. Ensure API key has the required permissions for the endpoint you're calling

## Uninstalling

```bash
rm ~/.config/opencode/plugins/binance-skills.js
rm ~/.config/opencode/skills/binance-skills
npm uninstall -g binance-trader-cli
```

Optionally delete the clone:

```bash
rm -rf ~/.config/opencode/binance-skills
```

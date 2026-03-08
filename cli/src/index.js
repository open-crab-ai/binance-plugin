#!/usr/bin/env node

import { Command } from 'commander';
import { registerSpotCommands } from './commands/spot.js';
import { registerFuturesCommands } from './commands/futures.js';
import { registerMarginCommands } from './commands/margin.js';
import { registerAlgoCommands } from './commands/algo.js';
import { registerWalletCommands } from './commands/wallet.js';
import { registerCopyTradingCommands } from './commands/copy-trading.js';
import { registerConvertCommands } from './commands/convert.js';
import { registerAlphaCommands } from './commands/alpha.js';
import { registerInstitutionalLoanCommands } from './commands/institutional-loan.js';

const program = new Command();

program
  .name('binance')
  .description('Binance REST API CLI — Financial Trading API for AI coding assistants')
  .version('1.0.0')
  .option('--apiKey <apiKey>', 'Binance API Key (or set BINANCE_API_KEY env)')
  .option('--secretKey <secretKey>', 'Binance Secret Key (or set BINANCE_SECRET_KEY env)')
  .option('--baseUrl <baseUrl>', 'Base URL for Spot/Margin/Wallet (default: https://api.binance.com)')
  .option('--futuresUrl <futuresUrl>', 'Base URL for Futures (default: https://fapi.binance.com)')
  .option('--testnet', 'Use testnet environment');

registerSpotCommands(program);
registerFuturesCommands(program);
registerMarginCommands(program);
registerAlgoCommands(program);
registerWalletCommands(program);
registerCopyTradingCommands(program);
registerConvertCommands(program);
registerAlphaCommands(program);
registerInstitutionalLoanCommands(program);

program.parseAsync(process.argv).catch((err) => {
  console.error(JSON.stringify({ error: err.message }));
  process.exit(1);
});

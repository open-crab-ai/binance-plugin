import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, output } from '../utils/client.js';

export function registerCopyTradingCommands(program) {
  const ct = program.command('copy-trading').description('Copy trading operations');

  ct.command('lead-symbol')
    .description('Get futures lead trading symbol whitelist')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/copyTrading/futures/leadSymbol', opts, true));
    });

  ct.command('user-status')
    .description('Get futures lead trader status')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/copyTrading/futures/userStatus', opts, true));
    });

  return ct;
}

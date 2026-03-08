import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, output } from '../utils/client.js';

export function registerAlphaCommands(program) {
  const alpha = program.command('alpha').description('Alpha trading operations');

  alpha.command('exchange-info')
    .description('Get Alpha trading rules and token info')
    .option('--symbol <symbol>', 'Symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = { ...opts };
      if (params.symbols) params.symbols = JSON.stringify(params.symbols.split(','));
      output(await spotGet(cfg, '/sapi/v1/alphaTrading/exchangeInfo', params));
    });

  alpha.command('ticker')
    .description('Get Alpha token price')
    .option('--symbol <symbol>', 'Symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = { ...opts };
      if (params.symbols) params.symbols = JSON.stringify(params.symbols.split(','));
      output(await spotGet(cfg, '/sapi/v1/alphaTrading/ticker/price', params));
    });

  alpha.command('klines')
    .description('Get Alpha token klines')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--interval <interval>', 'Interval: 1m,3m,5m,15m,30m,1h,2h,4h,6h,8h,12h,1d,3d,1w,1M')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/sapi/v1/alphaTrading/klines', opts));
    });

  alpha.command('order')
    .description('Place an Alpha trading order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--type <type>', 'Order type: MARKET')
    .option('--quantity <quantity>', 'Quantity')
    .option('--quoteOrderQty <quoteOrderQty>', 'Quote order quantity')
    .option('--newClientOrderId <newClientOrderId>', 'Client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/alphaTrading/order', opts));
    });

  alpha.command('get-order')
    .description('Get Alpha order status')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/alphaTrading/order', opts, true));
    });

  alpha.command('all-orders')
    .description('Get all Alpha orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Start from order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/alphaTrading/allOrders', opts, true));
    });

  alpha.command('account')
    .description('Get Alpha trading account info')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/alphaTrading/account', opts, true));
    });

  return alpha;
}

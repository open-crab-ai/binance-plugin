import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, output } from '../utils/client.js';

export function registerConvertCommands(program) {
  const convert = program.command('convert').description('Convert (flash swap) operations');

  convert.command('exchange-info')
    .description('Get convertible token pairs and limits')
    .option('--fromAsset <fromAsset>', 'From asset')
    .option('--toAsset <toAsset>', 'To asset')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/sapi/v1/convert/exchangeInfo', opts));
    });

  convert.command('asset-info')
    .description('Get supported asset precision info')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/convert/assetInfo', opts, true));
    });

  convert.command('get-quote')
    .description('Request a quote for token conversion')
    .requiredOption('--fromAsset <fromAsset>', 'From asset')
    .requiredOption('--toAsset <toAsset>', 'To asset')
    .option('--fromAmount <fromAmount>', 'From amount')
    .option('--toAmount <toAmount>', 'To amount')
    .option('--walletType <walletType>', 'SPOT or FUNDING')
    .option('--validTime <validTime>', 'Quote validity: 10s, 30s, 1m, 2m (default 10s)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/convert/getQuote', opts));
    });

  convert.command('accept-quote')
    .description('Accept the offered quote')
    .requiredOption('--quoteId <quoteId>', 'Quote ID from get-quote')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/convert/acceptQuote', opts));
    });

  convert.command('order-status')
    .description('Query convert order status')
    .option('--orderId <orderId>', 'Order ID')
    .option('--quoteId <quoteId>', 'Quote ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/convert/orderStatus', opts, true));
    });

  convert.command('trade-flow')
    .description('Get convert trade history')
    .requiredOption('--startTime <startTime>', 'Start timestamp')
    .requiredOption('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 100, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/convert/tradeFlow', opts, true));
    });

  // ── Limit Orders ──

  convert.command('limit-order')
    .description('Place a convert limit order')
    .requiredOption('--baseAsset <baseAsset>', 'Base asset')
    .requiredOption('--quoteAsset <quoteAsset>', 'Quote asset')
    .requiredOption('--limitPrice <limitPrice>', 'Limit price')
    .requiredOption('--side <side>', 'BUY or SELL')
    .option('--baseAmount <baseAmount>', 'Base amount')
    .option('--quoteAmount <quoteAmount>', 'Quote amount')
    .option('--walletType <walletType>', 'SPOT or FUNDING')
    .option('--expiredType <expiredType>', '1_D, 3_D, 7_D, 30_D')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/convert/limit/placeOrder', opts));
    });

  convert.command('cancel-limit')
    .description('Cancel a convert limit order')
    .requiredOption('--orderId <orderId>', 'Order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/convert/limit/cancelOrder', opts));
    });

  convert.command('open-limit-orders')
    .description('Get open convert limit orders')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/convert/limit/queryOpenOrders', opts, true));
    });

  return convert;
}

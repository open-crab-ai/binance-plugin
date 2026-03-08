import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, spotDelete, output } from '../utils/client.js';

export function registerMarginCommands(program) {
  const margin = program.command('margin').description('Margin trading operations');

  // ── Trading ──

  margin.command('order')
    .description('Place a margin order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--type <type>', 'LIMIT, MARKET, STOP_LOSS, STOP_LOSS_LIMIT, TAKE_PROFIT, TAKE_PROFIT_LIMIT, LIMIT_MAKER')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin, FALSE for cross (default)')
    .option('--quantity <quantity>', 'Quantity')
    .option('--quoteOrderQty <quoteOrderQty>', 'Quote order quantity')
    .option('--price <price>', 'Price')
    .option('--stopPrice <stopPrice>', 'Stop price')
    .option('--newClientOrderId <newClientOrderId>', 'Client order ID')
    .option('--newOrderRespType <newOrderRespType>', 'ACK, RESULT, or FULL')
    .option('--icebergQty <icebergQty>', 'Iceberg quantity')
    .option('--sideEffectType <sideEffectType>', 'NO_SIDE_EFFECT, MARGIN_BUY, AUTO_REPAY, AUTO_BORROW_REPAY')
    .option('--timeInForce <timeInForce>', 'GTC, IOC, FOK')
    .option('--selfTradePreventionMode <selfTradePreventionMode>', 'STP mode')
    .option('--autoRepayAtCancel <autoRepayAtCancel>', 'Auto repay at cancel')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/margin/order', opts));
    });

  margin.command('cancel-order')
    .description('Cancel a margin order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--newClientOrderId <newClientOrderId>', 'New client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotDelete(cfg, '/sapi/v1/margin/order', opts));
    });

  margin.command('cancel-all-orders')
    .description('Cancel all open margin orders on a symbol')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotDelete(cfg, '/sapi/v1/margin/openOrders', opts));
    });

  margin.command('get-order')
    .description('Get margin order status')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/order', opts, true));
    });

  margin.command('open-orders')
    .description('Get all open margin orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/openOrders', opts, true));
    });

  margin.command('all-orders')
    .description('Get all margin orders')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--orderId <orderId>', 'Start from order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500, max 500)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/allOrders', opts, true));
    });

  margin.command('my-trades')
    .description('Get margin trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--orderId <orderId>', 'Order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--fromId <fromId>', 'Trade ID to fetch from')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/myTrades', opts, true));
    });

  // ── Borrow / Repay ──

  margin.command('borrow-repay')
    .description('Margin borrow or repay')
    .requiredOption('--asset <asset>', 'Asset, e.g. BTC')
    .requiredOption('--isIsolated <isIsolated>', 'TRUE or FALSE')
    .requiredOption('--symbol <symbol>', 'Symbol (required for isolated)')
    .requiredOption('--amount <amount>', 'Amount')
    .requiredOption('--type <type>', 'BORROW or REPAY')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/margin/borrow-repay', opts));
    });

  margin.command('borrow-repay-records')
    .description('Get borrow/repay records')
    .requiredOption('--type <type>', 'BORROW or REPAY')
    .option('--asset <asset>', 'Asset')
    .option('--isolatedSymbol <isolatedSymbol>', 'Isolated symbol')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--current <current>', 'Current page (default 1)')
    .option('--size <size>', 'Page size (default 10, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/borrow-repay', opts, true));
    });

  // ── Account ──

  margin.command('account')
    .description('Get cross margin account details')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/account', opts, true));
    });

  margin.command('isolated-account')
    .description('Get isolated margin account info')
    .option('--symbols <symbols>', 'Comma-separated symbols (max 5)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/isolated/account', opts, true));
    });

  margin.command('max-borrowable')
    .description('Get max borrowable amount')
    .requiredOption('--asset <asset>', 'Asset')
    .option('--isolatedSymbol <isolatedSymbol>', 'Isolated symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/maxBorrowable', opts, true));
    });

  margin.command('max-transferable')
    .description('Get max transferable amount')
    .requiredOption('--asset <asset>', 'Asset')
    .option('--isolatedSymbol <isolatedSymbol>', 'Isolated symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/maxTransferable', opts, true));
    });

  margin.command('interest-history')
    .description('Get margin interest history')
    .option('--asset <asset>', 'Asset')
    .option('--isolatedSymbol <isolatedSymbol>', 'Isolated symbol')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--current <current>', 'Current page')
    .option('--size <size>', 'Page size')
    .option('--archived <archived>', 'true or false')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/interestHistory', opts, true));
    });

  margin.command('force-liquidation')
    .description('Get force liquidation record')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--isolatedSymbol <isolatedSymbol>', 'Isolated symbol')
    .option('--current <current>', 'Current page')
    .option('--size <size>', 'Page size (default 10, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/forceLiquidationRec', opts, true));
    });

  // ── Reference Data ──

  margin.command('all-assets')
    .description('Get all margin assets')
    .option('--asset <asset>', 'Asset')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/sapi/v1/margin/allAssets', opts));
    });

  margin.command('all-pairs')
    .description('Get all cross margin pairs')
    .option('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/sapi/v1/margin/allPairs', opts));
    });

  margin.command('isolated-all-pairs')
    .description('Get all isolated margin symbol info')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/sapi/v1/margin/isolated/allPairs'));
    });

  margin.command('interest-rate-history')
    .description('Get margin interest rate history')
    .requiredOption('--asset <asset>', 'Asset')
    .option('--vipLevel <vipLevel>', 'VIP level')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/interestRateHistory', opts, true));
    });

  margin.command('cross-margin-data')
    .description('Get cross margin fee data')
    .option('--vipLevel <vipLevel>', 'VIP level')
    .option('--coin <coin>', 'Coin')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/crossMarginData', opts, true));
    });

  margin.command('isolated-margin-data')
    .description('Get isolated margin fee data')
    .option('--vipLevel <vipLevel>', 'VIP level')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/isolatedMarginData', opts, true));
    });

  margin.command('isolated-margin-tier')
    .description('Get isolated margin tier data')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--tier <tier>', 'Tier')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/isolatedMarginTier', opts, true));
    });

  margin.command('rate-limit-order')
    .description('Get current margin order count usage')
    .option('--isIsolated <isIsolated>', 'TRUE for isolated margin')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/rateLimit/order', opts, true));
    });

  margin.command('small-liability')
    .description('Get small liability exchange coin list')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/exchange-small-liability', opts, true));
    });

  margin.command('small-liability-exchange')
    .description('Small liability exchange')
    .requiredOption('--assetNames <assetNames>', 'Comma-separated asset names')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/margin/exchange-small-liability', opts));
    });

  margin.command('small-liability-history')
    .description('Get small liability exchange history')
    .option('--current <current>', 'Current page')
    .option('--size <size>', 'Page size')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/margin/exchange-small-liability-history', opts, true));
    });

  return margin;
}

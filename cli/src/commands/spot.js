import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, spotDelete, output } from '../utils/client.js';

export function registerSpotCommands(program) {
  const spot = program.command('spot').description('Spot trading and market data');

  // ── Market Data (no auth) ──

  spot.command('exchange-info')
    .description('Get exchange trading rules and symbol info')
    .option('--symbol <symbol>', 'Single symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = {};
      if (opts.symbol) params.symbol = opts.symbol;
      if (opts.symbols) params.symbols = JSON.stringify(opts.symbols.split(','));
      output(await spotGet(cfg, '/api/v3/exchangeInfo', params));
    });

  spot.command('depth')
    .description('Get order book depth')
    .requiredOption('--symbol <symbol>', 'Symbol, e.g. BTCUSDT')
    .option('--limit <limit>', 'Depth limit (5, 10, 20, 50, 100, 500, 1000, 5000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/depth', opts));
    });

  spot.command('trades')
    .description('Get recent trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--limit <limit>', 'Number of trades (default 500, max 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/trades', opts));
    });

  spot.command('historical-trades')
    .description('Get older trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--limit <limit>', 'Limit')
    .option('--fromId <fromId>', 'Trade ID to fetch from')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/historicalTrades', opts));
    });

  spot.command('agg-trades')
    .description('Get compressed/aggregate trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--fromId <fromId>', 'ID to get aggregate trades from')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/aggTrades', opts));
    });

  spot.command('klines')
    .description('Get candlestick/kline data')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--interval <interval>', 'Interval: 1s,1m,3m,5m,15m,30m,1h,2h,4h,6h,8h,12h,1d,3d,1w,1M')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--timeZone <timeZone>', 'Timezone (default 0 UTC)')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/klines', opts));
    });

  spot.command('avg-price')
    .description('Get current average price')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/avgPrice', opts));
    });

  spot.command('ticker-24hr')
    .description('Get 24hr ticker price change statistics')
    .option('--symbol <symbol>', 'Symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .option('--type <type>', 'FULL or MINI (default FULL)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = { ...opts };
      if (params.symbols) params.symbols = JSON.stringify(params.symbols.split(','));
      output(await spotGet(cfg, '/api/v3/ticker/24hr', params));
    });

  spot.command('ticker')
    .description('Get latest price for a symbol')
    .option('--symbol <symbol>', 'Symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = { ...opts };
      if (params.symbols) params.symbols = JSON.stringify(params.symbols.split(','));
      output(await spotGet(cfg, '/api/v3/ticker/price', params));
    });

  spot.command('book-ticker')
    .description('Get best price/qty on the order book')
    .option('--symbol <symbol>', 'Symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = { ...opts };
      if (params.symbols) params.symbols = JSON.stringify(params.symbols.split(','));
      output(await spotGet(cfg, '/api/v3/ticker/bookTicker', params));
    });

  spot.command('ticker-trading-day')
    .description('Get price change statistics for a trading day')
    .option('--symbol <symbol>', 'Symbol')
    .option('--symbols <symbols>', 'Comma-separated symbols')
    .option('--timeZone <timeZone>', 'Timezone')
    .option('--type <type>', 'FULL or MINI')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      const params = { ...opts };
      if (params.symbols) params.symbols = JSON.stringify(params.symbols.split(','));
      output(await spotGet(cfg, '/api/v3/ticker/tradingDay', params));
    });

  // ── Trading (auth required) ──

  spot.command('order')
    .description('Place a new order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--type <type>', 'LIMIT, MARKET, STOP_LOSS, STOP_LOSS_LIMIT, TAKE_PROFIT, TAKE_PROFIT_LIMIT, LIMIT_MAKER')
    .option('--timeInForce <timeInForce>', 'GTC, IOC, FOK')
    .option('--quantity <quantity>', 'Order quantity')
    .option('--quoteOrderQty <quoteOrderQty>', 'Quote order quantity')
    .option('--price <price>', 'Price')
    .option('--newClientOrderId <newClientOrderId>', 'Client order ID')
    .option('--strategyId <strategyId>', 'Strategy ID')
    .option('--strategyType <strategyType>', 'Strategy type (>=1000000)')
    .option('--stopPrice <stopPrice>', 'Stop price')
    .option('--trailingDelta <trailingDelta>', 'Trailing delta')
    .option('--icebergQty <icebergQty>', 'Iceberg quantity')
    .option('--newOrderRespType <newOrderRespType>', 'ACK, RESULT, or FULL')
    .option('--selfTradePreventionMode <selfTradePreventionMode>', 'STP mode')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/api/v3/order', opts));
    });

  spot.command('test-order')
    .description('Test new order (validates but does not submit)')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--type <type>', 'Order type')
    .option('--timeInForce <timeInForce>', 'Time in force')
    .option('--quantity <quantity>', 'Quantity')
    .option('--quoteOrderQty <quoteOrderQty>', 'Quote order quantity')
    .option('--price <price>', 'Price')
    .option('--stopPrice <stopPrice>', 'Stop price')
    .option('--trailingDelta <trailingDelta>', 'Trailing delta')
    .option('--icebergQty <icebergQty>', 'Iceberg quantity')
    .option('--newOrderRespType <newOrderRespType>', 'Response type')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .option('--computeCommissionRates', 'Compute commission rates')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/api/v3/order/test', opts));
    });

  spot.command('cancel-order')
    .description('Cancel an active order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--newClientOrderId <newClientOrderId>', 'New client order ID for cancel')
    .option('--cancelRestrictions <cancelRestrictions>', 'ONLY_NEW or ONLY_PARTIALLY_FILLED')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotDelete(cfg, '/api/v3/order', opts));
    });

  spot.command('cancel-all-orders')
    .description('Cancel all open orders on a symbol')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotDelete(cfg, '/api/v3/openOrders', opts));
    });

  spot.command('cancel-replace')
    .description('Cancel an existing order and place a new one')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--type <type>', 'Order type')
    .requiredOption('--cancelReplaceMode <cancelReplaceMode>', 'STOP_ON_FAILURE or ALLOW_FAILURE')
    .option('--timeInForce <timeInForce>', 'Time in force')
    .option('--quantity <quantity>', 'Quantity')
    .option('--quoteOrderQty <quoteOrderQty>', 'Quote order quantity')
    .option('--price <price>', 'Price')
    .option('--cancelNewClientOrderId <cancelNewClientOrderId>', 'Client ID for cancel')
    .option('--cancelOrigClientOrderId <cancelOrigClientOrderId>', 'Orig client ID to cancel')
    .option('--cancelOrderId <cancelOrderId>', 'Order ID to cancel')
    .option('--newClientOrderId <newClientOrderId>', 'Client ID for new order')
    .option('--stopPrice <stopPrice>', 'Stop price')
    .option('--trailingDelta <trailingDelta>', 'Trailing delta')
    .option('--icebergQty <icebergQty>', 'Iceberg quantity')
    .option('--newOrderRespType <newOrderRespType>', 'Response type')
    .option('--selfTradePreventionMode <selfTradePreventionMode>', 'STP mode')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/api/v3/order/cancelReplace', opts));
    });

  spot.command('get-order')
    .description('Get order status')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/order', opts, true));
    });

  spot.command('open-orders')
    .description('Get all open orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/openOrders', opts, true));
    });

  spot.command('all-orders')
    .description('Get all orders (active, canceled, filled)')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Start from order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/allOrders', opts, true));
    });

  spot.command('my-trades')
    .description('Get trades for a specific account and symbol')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--fromId <fromId>', 'Trade ID to fetch from')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/myTrades', opts, true));
    });

  spot.command('my-allocations')
    .description('Get allocations resulting from SOR order fills')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--fromAllocationId <fromAllocationId>', 'Allocation ID to fetch from')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--orderId <orderId>', 'Order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/myAllocations', opts, true));
    });

  spot.command('rate-limit-order')
    .description('Get current order count usage for all intervals')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/rateLimit/order', opts, true));
    });

  spot.command('my-prevented-matches')
    .description('Get orders that expired due to STP')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--preventedMatchId <preventedMatchId>', 'Prevented match ID')
    .option('--orderId <orderId>', 'Order ID')
    .option('--fromPreventedMatchId <fromPreventedMatchId>', 'From prevented match ID')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/myPreventedMatches', opts, true));
    });

  // ── Account ──

  spot.command('account')
    .description('Get current account information')
    .option('--omitZeroBalances', 'Omit zero balances')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/account', opts, true));
    });

  spot.command('commission')
    .description('Get trade commission rates for a symbol')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/api/v3/account/commission', opts, true));
    });

  // ── System ──

  spot.command('ping')
    .description('Test connectivity to the API')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/ping'));
    });

  spot.command('time')
    .description('Get server time')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/api/v3/time'));
    });

  return spot;
}

import { getConfig, requireAuth } from '../utils/config.js';
import { futuresGet, futuresPost, futuresDelete, output } from '../utils/client.js';

export function registerFuturesCommands(program) {
  const futures = program.command('futures').description('USDS-Margined Futures trading');

  // ── Market Data (no auth) ──

  futures.command('exchange-info')
    .description('Get futures exchange trading rules and symbol info')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/exchangeInfo'));
    });

  futures.command('depth')
    .description('Get futures order book')
    .requiredOption('--symbol <symbol>', 'Symbol, e.g. BTCUSDT')
    .option('--limit <limit>', 'Depth limit (5, 10, 20, 50, 100, 500, 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/depth', opts));
    });

  futures.command('trades')
    .description('Get recent futures trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/trades', opts));
    });

  futures.command('historical-trades')
    .description('Get older futures trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--limit <limit>', 'Limit')
    .option('--fromId <fromId>', 'Trade ID to fetch from')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/historicalTrades', opts));
    });

  futures.command('agg-trades')
    .description('Get compressed/aggregate futures trades')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--fromId <fromId>', 'ID to get aggregate trades from')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/aggTrades', opts));
    });

  futures.command('klines')
    .description('Get futures candlestick/kline data')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--interval <interval>', 'Interval: 1m,3m,5m,15m,30m,1h,2h,4h,6h,8h,12h,1d,3d,1w,1M')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500, max 1500)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/klines', opts));
    });

  futures.command('ticker')
    .description('Get futures latest price')
    .option('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/ticker/price', opts));
    });

  futures.command('ticker-24hr')
    .description('Get futures 24hr price change statistics')
    .option('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/ticker/24hr', opts));
    });

  futures.command('book-ticker')
    .description('Get futures best price/qty on the order book')
    .option('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/ticker/bookTicker', opts));
    });

  futures.command('premium-index')
    .description('Get mark price and funding rate')
    .option('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/premiumIndex', opts));
    });

  futures.command('funding-rate')
    .description('Get funding rate history')
    .option('--symbol <symbol>', 'Symbol')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 100, max 1000)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/fundingRate', opts));
    });

  futures.command('funding-info')
    .description('Get funding rate info for all symbols')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/fundingInfo'));
    });

  futures.command('open-interest')
    .description('Get open interest')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/openInterest', opts));
    });

  futures.command('index-info')
    .description('Get composite index symbol information')
    .option('--symbol <symbol>', 'Symbol')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/indexInfo', opts));
    });

  // ── Trading (auth required) ──

  futures.command('order')
    .description('Place a new futures order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--type <type>', 'LIMIT, MARKET, STOP, STOP_MARKET, TAKE_PROFIT, TAKE_PROFIT_MARKET, TRAILING_STOP_MARKET')
    .option('--positionSide <positionSide>', 'BOTH, LONG, or SHORT')
    .option('--timeInForce <timeInForce>', 'GTC, IOC, FOK, GTD')
    .option('--quantity <quantity>', 'Order quantity')
    .option('--reduceOnly <reduceOnly>', 'true or false')
    .option('--price <price>', 'Price')
    .option('--newClientOrderId <newClientOrderId>', 'Client order ID')
    .option('--stopPrice <stopPrice>', 'Stop price')
    .option('--closePosition <closePosition>', 'Close-All (true/false)')
    .option('--activationPrice <activationPrice>', 'Activation price for TRAILING_STOP_MARKET')
    .option('--callbackRate <callbackRate>', 'Callback rate for TRAILING_STOP_MARKET')
    .option('--workingType <workingType>', 'MARK_PRICE or CONTRACT_PRICE')
    .option('--priceProtect <priceProtect>', 'true or false')
    .option('--newOrderRespType <newOrderRespType>', 'ACK or RESULT')
    .option('--priceMatch <priceMatch>', 'OPPONENT, QUEUE, etc.')
    .option('--selfTradePreventionMode <selfTradePreventionMode>', 'STP mode')
    .option('--goodTillDate <goodTillDate>', 'GTD cancel timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/order', opts));
    });

  futures.command('batch-orders')
    .description('Place multiple futures orders (JSON array)')
    .requiredOption('--batchOrders <batchOrders>', 'JSON array of orders')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/batchOrders', opts));
    });

  futures.command('cancel-order')
    .description('Cancel a futures order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresDelete(cfg, '/fapi/v1/order', opts));
    });

  futures.command('cancel-all-orders')
    .description('Cancel all open futures orders on a symbol')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresDelete(cfg, '/fapi/v1/allOpenOrders', opts));
    });

  futures.command('cancel-batch-orders')
    .description('Cancel multiple futures orders')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderIdList <orderIdList>', 'Comma-separated order IDs')
    .option('--origClientOrderIdList <origClientOrderIdList>', 'Comma-separated client order IDs')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      const params = { ...opts };
      if (params.orderIdList) params.orderIdList = JSON.stringify(params.orderIdList.split(','));
      if (params.origClientOrderIdList) params.origClientOrderIdList = JSON.stringify(params.origClientOrderIdList.split(','));
      output(await futuresDelete(cfg, '/fapi/v1/batchOrders', params));
    });

  futures.command('countdown-cancel-all')
    .description('Auto-cancel all open orders (dead man switch)')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--countdownTime <countdownTime>', 'Countdown time in ms (0 to cancel)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/countdownCancelAll', opts));
    });

  futures.command('get-order')
    .description('Get futures order status')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Order ID')
    .option('--origClientOrderId <origClientOrderId>', 'Original client order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/order', opts, true));
    });

  futures.command('open-orders')
    .description('Get all open futures orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/openOrders', opts, true));
    });

  futures.command('all-orders')
    .description('Get all futures orders (active, canceled, filled)')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Start from order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/allOrders', opts, true));
    });

  futures.command('user-trades')
    .description('Get futures account trade list')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--orderId <orderId>', 'Order ID')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--fromId <fromId>', 'Trade ID to fetch from')
    .option('--limit <limit>', 'Limit (default 500, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/userTrades', opts, true));
    });

  futures.command('force-orders')
    .description('Get futures forced liquidation orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--autoCloseType <autoCloseType>', 'LIQUIDATION or ADL')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 50, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/forceOrders', opts, true));
    });

  // ── Account ──

  futures.command('balance')
    .description('Get futures account balance')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v2/balance', opts, true));
    });

  futures.command('account')
    .description('Get futures account information')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v2/account', opts, true));
    });

  futures.command('position-risk')
    .description('Get position information')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v2/positionRisk', opts, true));
    });

  futures.command('leverage')
    .description('Change initial leverage')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--leverage <leverage>', 'Leverage value (1-125)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/leverage', opts));
    });

  futures.command('margin-type')
    .description('Change margin type')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--marginType <marginType>', 'ISOLATED or CROSSED')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/marginType', opts));
    });

  futures.command('position-margin')
    .description('Modify isolated position margin')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--amount <amount>', 'Margin amount')
    .requiredOption('--type <type>', '1: Add, 2: Reduce')
    .option('--positionSide <positionSide>', 'BOTH, LONG, SHORT')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/positionMargin', opts));
    });

  futures.command('position-margin-history')
    .description('Get position margin change history')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--type <type>', '1: Add, 2: Reduce')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 500)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/positionMargin/history', opts, true));
    });

  futures.command('income')
    .description('Get income history')
    .option('--symbol <symbol>', 'Symbol')
    .option('--incomeType <incomeType>', 'TRANSFER, WELCOME_BONUS, REALIZED_PNL, FUNDING_FEE, COMMISSION, etc.')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (default 100, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/income', opts, true));
    });

  futures.command('leverage-bracket')
    .description('Get notional and leverage brackets')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/leverageBracket', opts, true));
    });

  futures.command('adl-quantile')
    .description('Get position ADL quantile estimation')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/adlQuantile', opts, true));
    });

  futures.command('commission-rate')
    .description('Get user commission rate')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/commissionRate', opts, true));
    });

  futures.command('position-side-dual')
    .description('Get current position mode (hedge/one-way)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/positionSide/dual', opts, true));
    });

  futures.command('set-position-side')
    .description('Change position mode')
    .requiredOption('--dualSidePosition <dualSidePosition>', 'true for Hedge Mode, false for One-way')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/positionSide/dual', opts));
    });

  futures.command('multi-assets-margin')
    .description('Get current multi-assets mode')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresGet(cfg, '/fapi/v1/multiAssetsMargin', opts, true));
    });

  futures.command('set-multi-assets-margin')
    .description('Change multi-assets mode')
    .requiredOption('--multiAssetsMargin <multiAssetsMargin>', 'true or false')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await futuresPost(cfg, '/fapi/v1/multiAssetsMargin', opts));
    });

  // ── System ──

  futures.command('ping')
    .description('Test futures API connectivity')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/ping'));
    });

  futures.command('time')
    .description('Get futures server time')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await futuresGet(cfg, '/fapi/v1/time'));
    });

  return futures;
}

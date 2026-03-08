import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, spotDelete, output } from '../utils/client.js';

export function registerAlgoCommands(program) {
  const algo = program.command('algo').description('Algorithmic trading (TWAP/VP)');

  // ── Futures Algo ──

  algo.command('futures-twap')
    .description('Place futures TWAP order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--quantity <quantity>', 'Quantity')
    .requiredOption('--duration <duration>', 'Duration in seconds')
    .option('--positionSide <positionSide>', 'BOTH, LONG, SHORT')
    .option('--clientAlgoId <clientAlgoId>', 'Client algo ID')
    .option('--reduceOnly <reduceOnly>', 'true or false')
    .option('--limitPrice <limitPrice>', 'Limit price')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/algo/futures/newOrderTwap', opts));
    });

  algo.command('futures-vp')
    .description('Place futures VP (Volume Participation) order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--quantity <quantity>', 'Quantity')
    .requiredOption('--urgency <urgency>', 'LOW, MEDIUM, HIGH')
    .option('--positionSide <positionSide>', 'BOTH, LONG, SHORT')
    .option('--clientAlgoId <clientAlgoId>', 'Client algo ID')
    .option('--reduceOnly <reduceOnly>', 'true or false')
    .option('--limitPrice <limitPrice>', 'Limit price')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/algo/futures/newOrderVp', opts));
    });

  algo.command('futures-cancel')
    .description('Cancel futures algo order')
    .requiredOption('--algoId <algoId>', 'Algo order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotDelete(cfg, '/sapi/v1/algo/futures/order', opts));
    });

  algo.command('futures-open-orders')
    .description('Get open futures algo orders')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/algo/futures/openOrders', opts, true));
    });

  algo.command('futures-historical-orders')
    .description('Get historical futures algo orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--side <side>', 'BUY or SELL')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--page <page>', 'Page number')
    .option('--pageSize <pageSize>', 'Page size (default 100, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/algo/futures/historicalOrders', opts, true));
    });

  algo.command('futures-sub-orders')
    .description('Get futures algo sub orders')
    .requiredOption('--algoId <algoId>', 'Algo order ID')
    .option('--page <page>', 'Page number')
    .option('--pageSize <pageSize>', 'Page size (default 100, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/algo/futures/subOrders', opts, true));
    });

  // ── Spot Algo ──

  algo.command('spot-twap')
    .description('Place spot TWAP order')
    .requiredOption('--symbol <symbol>', 'Symbol')
    .requiredOption('--side <side>', 'BUY or SELL')
    .requiredOption('--quantity <quantity>', 'Quantity')
    .requiredOption('--duration <duration>', 'Duration in seconds')
    .option('--clientAlgoId <clientAlgoId>', 'Client algo ID')
    .option('--limitPrice <limitPrice>', 'Limit price')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/algo/spot/newOrderTwap', opts));
    });

  algo.command('spot-cancel')
    .description('Cancel spot algo order')
    .requiredOption('--algoId <algoId>', 'Algo order ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotDelete(cfg, '/sapi/v1/algo/spot/order', opts));
    });

  algo.command('spot-open-orders')
    .description('Get open spot algo orders')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/algo/spot/openOrders', opts, true));
    });

  algo.command('spot-historical-orders')
    .description('Get historical spot algo orders')
    .option('--symbol <symbol>', 'Symbol')
    .option('--side <side>', 'BUY or SELL')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--page <page>', 'Page number')
    .option('--pageSize <pageSize>', 'Page size (default 100, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/algo/spot/historicalOrders', opts, true));
    });

  algo.command('spot-sub-orders')
    .description('Get spot algo sub orders')
    .requiredOption('--algoId <algoId>', 'Algo order ID')
    .option('--page <page>', 'Page number')
    .option('--pageSize <pageSize>', 'Page size (default 100, max 100)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/algo/spot/subOrders', opts, true));
    });

  return algo;
}

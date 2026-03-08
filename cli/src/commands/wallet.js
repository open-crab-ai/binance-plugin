import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, output } from '../utils/client.js';

export function registerWalletCommands(program) {
  const wallet = program.command('wallet').description('Wallet and asset management');

  // ── System Status ──

  wallet.command('system-status')
    .description('Get system status')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await spotGet(cfg, '/sapi/v1/system/status'));
    });

  // ── Capital ──

  wallet.command('all-coins')
    .description('Get information of all coins')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/capital/config/getall', opts, true));
    });

  wallet.command('deposit-address')
    .description('Get deposit address')
    .requiredOption('--coin <coin>', 'Coin, e.g. BTC')
    .option('--network <network>', 'Network')
    .option('--amount <amount>', 'Amount')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/capital/deposit/address', opts, true));
    });

  wallet.command('deposit-address-list')
    .description('Get deposit address list with network')
    .requiredOption('--coin <coin>', 'Coin')
    .option('--network <network>', 'Network')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/capital/deposit/address/list', opts, true));
    });

  wallet.command('deposit-history')
    .description('Get deposit history')
    .option('--coin <coin>', 'Coin')
    .option('--status <status>', '0:pending, 6:credited, 1:success')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--offset <offset>', 'Offset')
    .option('--limit <limit>', 'Limit (default 1000, max 1000)')
    .option('--txId <txId>', 'Transaction ID')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/capital/deposit/hisrec', opts, true));
    });

  wallet.command('withdraw')
    .description('Submit a withdraw request')
    .requiredOption('--coin <coin>', 'Coin')
    .requiredOption('--address <address>', 'Withdraw address')
    .requiredOption('--amount <amount>', 'Amount')
    .option('--withdrawOrderId <withdrawOrderId>', 'Client withdraw ID')
    .option('--network <network>', 'Network')
    .option('--addressTag <addressTag>', 'Secondary address identifier (memo/tag)')
    .option('--transactionFeeFlag <transactionFeeFlag>', 'true: fee deducted from amount')
    .option('--name <name>', 'Address name')
    .option('--walletType <walletType>', '0: spot, 1: funding')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/capital/withdraw/apply', opts));
    });

  wallet.command('withdraw-history')
    .description('Get withdraw history')
    .option('--coin <coin>', 'Coin')
    .option('--withdrawOrderId <withdrawOrderId>', 'Client withdraw ID')
    .option('--status <status>', '0-6 status codes')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--offset <offset>', 'Offset')
    .option('--limit <limit>', 'Limit (default 1000, max 1000)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/capital/withdraw/history', opts, true));
    });

  wallet.command('withdraw-quota')
    .description('Get user withdraw quota')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/capital/withdraw/quota', opts, true));
    });

  // ── Asset ──

  wallet.command('balance')
    .description('Get user wallet balance')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/asset/wallet/balance', opts, true));
    });

  wallet.command('user-asset')
    .description('Get user assets (spot account)')
    .option('--asset <asset>', 'Asset')
    .option('--needBtcValuation <needBtcValuation>', 'true or false')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v3/asset/getUserAsset', opts));
    });

  wallet.command('funding-asset')
    .description('Get funding wallet balance')
    .option('--asset <asset>', 'Asset')
    .option('--needBtcValuation <needBtcValuation>', 'true or false')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/asset/get-funding-asset', opts));
    });

  wallet.command('asset-detail')
    .description('Get asset detail')
    .option('--asset <asset>', 'Asset')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/asset/assetDetail', opts, true));
    });

  wallet.command('trade-fee')
    .description('Get trade fee')
    .option('--symbol <symbol>', 'Symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/asset/tradeFee', opts, true));
    });

  // ── Transfer ──

  wallet.command('transfer')
    .description('Universal transfer between accounts')
    .requiredOption('--type <type>', 'Transfer type (e.g. MAIN_UMFUTURE, UMFUTURE_MAIN, MAIN_FUNDING, etc.)')
    .requiredOption('--asset <asset>', 'Asset')
    .requiredOption('--amount <amount>', 'Amount')
    .option('--fromSymbol <fromSymbol>', 'From symbol (isolated margin)')
    .option('--toSymbol <toSymbol>', 'To symbol (isolated margin)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/asset/transfer', opts));
    });

  wallet.command('transfer-history')
    .description('Get universal transfer history')
    .requiredOption('--type <type>', 'Transfer type')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--current <current>', 'Current page (default 1)')
    .option('--size <size>', 'Page size (default 10, max 100)')
    .option('--fromSymbol <fromSymbol>', 'From symbol')
    .option('--toSymbol <toSymbol>', 'To symbol')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/asset/transfer', opts, true));
    });

  // ── Dust ──

  wallet.command('dust-btc')
    .description('Get assets that can be converted into BNB')
    .option('--accountType <accountType>', 'SPOT or MARGIN')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/asset/dust-btc', opts));
    });

  wallet.command('dust')
    .description('Convert dust assets to BNB')
    .requiredOption('--asset <asset>', 'Comma-separated assets to convert')
    .option('--accountType <accountType>', 'SPOT or MARGIN')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      const params = { ...opts };
      params.asset = params.asset.split(',');
      output(await spotPost(cfg, '/sapi/v1/asset/dust', params));
    });

  wallet.command('dust-log')
    .description('Get dust conversion log')
    .option('--accountType <accountType>', 'SPOT or MARGIN')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/asset/dribblet', opts, true));
    });

  // ── Snapshot ──

  wallet.command('account-snapshot')
    .description('Get daily account snapshot')
    .requiredOption('--type <type>', 'SPOT, MARGIN, or FUTURES')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--limit <limit>', 'Limit (min 7, max 30, default 7)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/accountSnapshot', opts, true));
    });

  // ── Account Info ──

  wallet.command('account-info')
    .description('Get account info (VIP level, margin/futures status)')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/account/info', opts, true));
    });

  wallet.command('api-restrictions')
    .description('Get API key permissions')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/account/apiRestrictions', opts, true));
    });

  wallet.command('delist-schedule')
    .description('Get spot delist schedule')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/spot/delist-schedule', opts, true));
    });

  return wallet;
}

import { getConfig, requireAuth } from '../utils/config.js';
import { spotGet, spotPost, output } from '../utils/client.js';

export function registerInstitutionalLoanCommands(program) {
  const loan = program.command('institutional-loan').description('Institutional loan operations');

  loan.command('margin-data')
    .description('Get institutional loan margin data')
    .option('--vipLevel <vipLevel>', 'VIP level')
    .option('--loanCoin <loanCoin>', 'Loan coin')
    .option('--collateralCoin <collateralCoin>', 'Collateral coin')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/institutionalLoan/marginData', opts, true));
    });

  loan.command('ongoing-orders')
    .description('Get institutional loan ongoing orders')
    .option('--orderId <orderId>', 'Order ID')
    .option('--loanCoin <loanCoin>', 'Loan coin')
    .option('--collateralCoin <collateralCoin>', 'Collateral coin')
    .option('--current <current>', 'Current page')
    .option('--limit <limit>', 'Page size')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/institutionalLoan/ongoing/orders', opts, true));
    });

  loan.command('repay')
    .description('Repay institutional loan')
    .requiredOption('--orderId <orderId>', 'Order ID')
    .requiredOption('--amount <amount>', 'Repay amount')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/institutionalLoan/repay', opts));
    });

  loan.command('repay-history')
    .description('Get institutional loan repay history')
    .option('--orderId <orderId>', 'Order ID')
    .option('--loanCoin <loanCoin>', 'Loan coin')
    .option('--collateralCoin <collateralCoin>', 'Collateral coin')
    .option('--current <current>', 'Current page')
    .option('--limit <limit>', 'Page size')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/institutionalLoan/repay/history', opts, true));
    });

  loan.command('adjust-ltv')
    .description('Adjust institutional loan LTV')
    .requiredOption('--orderId <orderId>', 'Order ID')
    .requiredOption('--amount <amount>', 'Amount')
    .requiredOption('--direction <direction>', 'ADDITIONAL or REDUCED')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotPost(cfg, '/sapi/v1/institutionalLoan/adjust/ltv', opts));
    });

  loan.command('ltv-history')
    .description('Get institutional loan LTV adjustment history')
    .option('--orderId <orderId>', 'Order ID')
    .option('--loanCoin <loanCoin>', 'Loan coin')
    .option('--collateralCoin <collateralCoin>', 'Collateral coin')
    .option('--current <current>', 'Current page')
    .option('--limit <limit>', 'Page size')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/institutionalLoan/ltv/history', opts, true));
    });

  loan.command('borrow-history')
    .description('Get institutional loan borrow history')
    .option('--orderId <orderId>', 'Order ID')
    .option('--loanCoin <loanCoin>', 'Loan coin')
    .option('--collateralCoin <collateralCoin>', 'Collateral coin')
    .option('--current <current>', 'Current page')
    .option('--limit <limit>', 'Page size')
    .option('--startTime <startTime>', 'Start timestamp')
    .option('--endTime <endTime>', 'End timestamp')
    .option('--recvWindow <recvWindow>', 'Receive window')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await spotGet(cfg, '/sapi/v1/institutionalLoan/borrow/history', opts, true));
    });

  return loan;
}

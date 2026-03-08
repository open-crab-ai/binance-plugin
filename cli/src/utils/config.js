import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function loadEnvFile() {
  const envPaths = [
    resolve(process.cwd(), '.env'),
    resolve(process.env.HOME || '', '.binance', '.env'),
  ];
  for (const p of envPaths) {
    if (existsSync(p)) {
      const content = readFileSync(p, 'utf-8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
      return;
    }
  }
}

const BASE_URLS = {
  spot: 'https://api.binance.com',
  futures: 'https://fapi.binance.com',
};

const TESTNET_URLS = {
  spot: 'https://testnet.binance.vision',
  futures: 'https://testnet.binancefuture.com',
};

export function getConfig(opts = {}) {
  loadEnvFile();
  const testnet = opts.testnet || process.env.BINANCE_TESTNET === '1' || false;
  return {
    apiKey: opts.apiKey || process.env.BINANCE_API_KEY || '',
    secretKey: opts.secretKey || process.env.BINANCE_SECRET_KEY || '',
    baseUrl: opts.baseUrl || (testnet ? TESTNET_URLS.spot : BASE_URLS.spot),
    futuresUrl: opts.futuresUrl || (testnet ? TESTNET_URLS.futures : BASE_URLS.futures),
    testnet,
  };
}

export function requireAuth(config) {
  if (!config.apiKey || !config.secretKey) {
    console.error(JSON.stringify({
      error: 'Missing API credentials. Set BINANCE_API_KEY and BINANCE_SECRET_KEY in .env or environment variables.',
    }));
    process.exit(1);
  }
}

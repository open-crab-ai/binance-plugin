import crypto from 'node:crypto';

export function createSignature(queryString, secretKey) {
  return crypto.createHmac('sha256', secretKey)
    .update(queryString)
    .digest('hex');
}

export function buildQueryString(params) {
  const filtered = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '');
  if (filtered.length === 0) return '';
  return new URLSearchParams(filtered).toString();
}

export function signQuery(params, secretKey) {
  const qs = buildQueryString({ ...params, timestamp: Date.now() });
  const signature = createSignature(qs, secretKey);
  return qs + '&signature=' + signature;
}

export function buildHeaders(apiKey) {
  return {
    'X-MBX-APIKEY': apiKey,
  };
}

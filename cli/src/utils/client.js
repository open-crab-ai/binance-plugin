import { buildHeaders, buildQueryString, signQuery } from './auth.js';

export async function request(config, method, baseUrl, path, params = {}, { signed = false, body = null } = {}) {
  let url = baseUrl + path;
  const headers = buildHeaders(config.apiKey);

  if (signed) {
    const signedQs = signQuery(params, config.secretKey);
    if (method === 'GET' || method === 'DELETE') {
      url += '?' + signedQs;
    } else {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
      body = signedQs;
    }
  } else {
    const qs = buildQueryString(params);
    if (qs) url += '?' + qs;
  }

  const fetchOpts = { method, headers };
  if (body && (method === 'POST' || method === 'PUT' || method === 'DELETE')) {
    fetchOpts.body = body;
    if (!headers['Content-Type']) {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
    }
  }

  const resp = await fetch(url, fetchOpts);
  const data = await resp.json();
  return data;
}

export async function spotGet(config, path, params = {}, signed = false) {
  return request(config, 'GET', config.baseUrl, path, params, { signed });
}

export async function spotPost(config, path, params = {}, signed = true) {
  return request(config, 'POST', config.baseUrl, path, params, { signed });
}

export async function spotDelete(config, path, params = {}, signed = true) {
  return request(config, 'DELETE', config.baseUrl, path, params, { signed });
}

export async function futuresGet(config, path, params = {}, signed = false) {
  return request(config, 'GET', config.futuresUrl, path, params, { signed });
}

export async function futuresPost(config, path, params = {}, signed = true) {
  return request(config, 'POST', config.futuresUrl, path, params, { signed });
}

export async function futuresDelete(config, path, params = {}, signed = true) {
  return request(config, 'DELETE', config.futuresUrl, path, params, { signed });
}

export function output(data) {
  console.log(JSON.stringify(data, null, 2));
}

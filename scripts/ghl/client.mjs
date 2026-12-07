// Minimal HighLevel API v2 client (Private Integration Token, location-scoped).
// Node 18+ (global fetch). Loads root .env if present.
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const envPath = resolve(process.cwd(), '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

export const BASE = process.env.GHL_API_BASE || 'https://services.leadconnectorhq.com';
export const LOCATION_ID = process.env.GHL_LOCATION_ID;
const TOKEN = process.env.GHL_PRIVATE_INTEGRATION_TOKEN;

export function assertEnv() {
  const missing = [];
  if (!TOKEN) missing.push('GHL_PRIVATE_INTEGRATION_TOKEN');
  if (!LOCATION_ID) missing.push('GHL_LOCATION_ID');
  if (missing.length) {
    console.error(`Missing ${missing.join(', ')} — copy .env.example to .env and fill them in.`);
    process.exit(1);
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function ghl(path, { method = 'GET', body, retries = 3 } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Version: '2021-07-28',
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 429 && retries > 0) {
    const wait = Number(res.headers.get('retry-after') || 2) * 1000;
    await sleep(wait);
    return ghl(path, { method, body, retries: retries - 1 });
  }
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
  if (!res.ok) {
    const err = new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 300)}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

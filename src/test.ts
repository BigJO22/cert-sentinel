import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { recordCertificate, getLatestHistory } from './history/tracker.js';
import { assessCertificateRisk, type CertificateStatus } from './intelligence/risk-engine.js';
import { toStatseekerMetrics, toStatseekerCsv } from './statseeker/metrics.js';

function loadDotEnv(): void {
  const envPath = path.resolve('.env');
  if (!existsSync(envPath)) return;

  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || match[1].startsWith('#')) continue;

    const value = match[2].replace(/^(["'])(.*)\1$/, '$2').trim();
    process.env[match[1]] ??= value;
  }
}

function loadDomains(): string[] {
  for (const file of ['domains.txt', 'src/domains.txt']) {
    if (!existsSync(file)) continue;

    const entries = readFileSync(file, 'utf8')
      .split(/\r?\n/)
      .map(value => value.trim())
      .filter(value => value && !value.startsWith('#'));

    if (entries.length) return [...new Set(entries)];
  }

  throw new Error('No domains configured. Add one hostname per line to domains.txt or src/domains.txt.');
}

interface TelegraphResponse {
  delivery?: string;
  served_rank?: number | string;
  cost_usd_total?: number | string;
  payments?: Array<{ receipt_hash?: string }>;
  findings?: { items?: Array<{ name?: string; value?: unknown }> };
  result?: unknown;
  [key: string]: unknown;
}

interface NormalizedResult {
  delivery?: string;
  rank?: number | string;
  cost?: number | string;
  receipt?: string;
  findings: Record<string, unknown>;
}

loadDotEnv();

const API_URL = process.env.ANJOMAN_API_URL?.trim() || 'https://anjoman.ai/api/engine/ask';
const WARN_DAYS = Number(process.env.WARN_DAYS ?? 21);
const API_KEY = process.env.ANJOMAN_API_KEY;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function normalizeResponse(payload: TelegraphResponse): NormalizedResult {
  const inner = (payload.result && typeof payload.result === 'object'
    ? payload.result
    : payload) as TelegraphResponse;

  const rawItems = inner.findings?.items ?? payload.findings?.items ?? [];
  const findings: Record<string, unknown> = {};

  for (const item of rawItems) {
    if (item.name) findings[item.name] = item.value;
  }

  if (inner.result && typeof inner.result === 'object') {
    Object.assign(findings, inner.result);
  }

  return {
    delivery: inner.delivery ?? payload.delivery,
    rank: inner.served_rank ?? payload.served_rank,
    cost: inner.cost_usd_total ?? payload.cost_usd_total,
    receipt: inner.payments?.[0]?.receipt_hash ?? payload.payments?.[0]?.receipt_hash,
    findings
  };
}

async function ask(host: string): Promise<NormalizedResult> {
  if (!API_KEY) {
    throw new Error('ANJOMAN_API_KEY is missing. Configure it in .env or GitHub Actions secrets.');
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      intent: 'SSL_VERIFICATION_CERT',
      params: { host }
    }),
    signal: AbortSignal.timeout(30_000)
  });

  const body = await response.text();

  if (!response.ok) {
    throw new Error(`Telegraph request failed (HTTP ${response.status}): ${body.slice(0, 300)}`);
  }

  let payload: TelegraphResponse;

  try {
    payload = JSON.parse(body) as TelegraphResponse;
  } catch {
    throw new Error('Telegraph returned a non-JSON response.');
  }

  return normalizeResponse(payload);
}

async function check(host: string): Promise<NormalizedResult> {
  let last: NormalizedResult | undefined;

  for (let attempt = 0; attempt < 5; attempt++) {
    last = await ask(host);

    if (last.delivery === 'specialist') return last;

    if (attempt < 4) await sleep(1500);
  }

  return last ?? { findings: {} };
}

function isTrue(value: unknown): boolean {
  return value === true ||
    (typeof value === 'string' &&
      ['true', 'yes', '1', 'expired'].includes(value.toLowerCase()));
}

function isFalse(value: unknown): boolean {
  return value === false ||
    (typeof value === 'string' &&
      ['false', 'no', '0', 'valid'].includes(value.toLowerCase()));
}

function classify(result: NormalizedResult): {
  status: CertificateStatus;
  message: string;
  validTo?: string;
} {
  if (result.delivery !== 'specialist') {
    return {
      status: 'UNVERIFIED',
      message: 'No specialist delivery was confirmed.'
    };
  }

  const f = result.findings;
  const valid = f.valid ?? f.certificate_valid;
  const expired = isTrue(f.expired);
  const validTo = typeof f.valid_to === 'string' ? f.valid_to : undefined;

  if (isFalse(valid) || expired) {
    return {
      status: 'INVALID',
      message: String(f.verdict ?? 'Certificate reported invalid or expired.'),
      ...(validTo ? { validTo } : {})
    };
  }

  if (validTo) {
    const expiry = Date.parse(validTo);

    if (!Number.isFinite(expiry)) {
      return {
        status: 'UNVERIFIED',
        message: 'Verifier supplied an unparseable expiration date.',
        validTo
      };
    }

    const days = Math.floor((expiry - Date.now()) / 86_400_000);

    if (days < 0) {
      return {
        status: 'INVALID',
        message: `Certificate expired ${Math.abs(days)} day(s) ago.`,
        validTo
      };
    }

    if (days <= WARN_DAYS) {
      return {
        status: 'EXPIRING',
        message: `${days} day(s) remain (expires ${validTo}).`,
        validTo
      };
    }

    return {
      status: 'OK',
      message: `${days} day(s) remain (expires ${validTo}).`,
      validTo
    };
  }

  if (isTrue(valid)) {
    return {
      status: 'OK',
      message: 'Verifier reports certificate valid; expiry date was not supplied.'
    };
  }

  return {
    status: 'UNVERIFIED',
    message: 'Specialist response did not contain enough validity information.'
  };
}

function markdownCell(value: unknown): string {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

async function main(): Promise<void> {
  loadDotEnv();

  const domains = loadDomains();

  if (!Number.isFinite(WARN_DAYS) || WARN_DAYS < 0) {
    throw new Error('WARN_DAYS must be a non-negative number.');
  }

  if (!API_KEY) {
    throw new Error('ANJOMAN_API_KEY is not configured.');
  }

  console.log(`\nCERT SENTINEL - ${domains.length} domain(s)`);
  console.log('Tele

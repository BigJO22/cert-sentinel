import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { recordCertificate, getLatestHistory } from './history/tracker.js';
import { assessCertificateRisk, type CertificateStatus } from './intelligence/risk-engine.js';
import { toStatseekerMetrics, toStatseekerCsv } from './statseeker/metrics.js';
import { syncCertificateHistory } from './statekeeper/client.js';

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

  for (let attempt = 0; attempt < 4; attempt++) {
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

    if (response.status === 429 && attempt < 3) {
      const retryAfter = Number(response.headers.get('retry-after'));
      const delay = Number.isFinite(retryAfter) && retryAfter > 0
        ? retryAfter * 1000
        : 3000 * (2 ** attempt);

      console.warn(
        `Telegraph rate limit for ${host}. Retrying in ${Math.ceil(delay / 1000)} seconds...`
      );

      await sleep(Math.min(delay, 30_000));
      continue;
    }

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

  throw new Error(`Telegraph rate limit persisted after retries for ${host}.`);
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
  console.log('Telegraph specialist verification + certificate risk intelligence\n');

  const summary = { OK: 0, EXPIRING: 0, INVALID: 0, UNVERIFIED: 0 };
  const rows: string[] = [];
  let requestErrors = 0;

  for (const domain of domains) {
    const checkedAt = new Date().toISOString();

    try {
      const result = await check(domain);
      const classification = classify(result);
      const validTo = classification.validTo;

      const daysRemaining = validTo && Number.isFinite(Date.parse(validTo))
        ? Math.floor((Date.parse(validTo) - Date.now()) / 86400000)
        : undefined;

      const risk = assessCertificateRisk(domain, classification.status, validTo);

      summary[classification.status]++;

      const issuer = typeof result.findings.issuer === 'string'
        ? result.findings.issuer
        : '';

      const verificationSource = result.delivery === 'specialist'
        ? 'telegraph-specialist'
        : 'telegraph-unverified';

      recordCertificate({
        domain,
        status: classification.status,
        checkedAt,
        validTo,
        daysRemaining,
        riskLevel: risk.riskLevel,
        riskScore: risk.riskScore,
        issuer,
        minerRank: result.rank,
        costUsd: result.cost,
        receiptHash: result.receipt,
        verificationSource
      });

      console.log(`${classification.status.padEnd(10)} ${domain} - ${classification.message}`);

      console.log(
        `           Risk: ${risk.riskLevel} (${risk.riskScore ?? 'not scored'})`
      );

      rows.push(
        `| ${markdownCell(domain)} | ${classification.status} | ${risk.riskLevel} | ${risk.riskScore ?? 'N/A'} | ${daysRemaining ?? 'N/A'} | ${markdownCell(classification.message)} | ${markdownCell(issuer)} | ${result.receipt ?? 'Not returned'} |`
      );

    } catch (error) {
      requestErrors++;
      summary.UNVERIFIED++;

      const message = error instanceof Error ? error.message : String(error);
      const risk = assessCertificateRisk(domain, 'UNVERIFIED');

      recordCertificate({
        domain,
        status: 'UNVERIFIED',
        checkedAt,
        riskLevel: risk.riskLevel,
        riskScore: risk.riskScore,
        verificationSource: 'request-error'
      });

      console.error(`UNVERIFIED ${domain} - ${message}`);

      rows.push(
        `| ${markdownCell(domain)} | UNVERIFIED | UNKNOWN | N/A | N/A | ${markdownCell(message)} | | Not returned |`
      );
    }

    // Pause between domains to reduce Telegraph rate limiting.
    await sleep(2000);
  }

  // Sync certificate history separately so StateKeeper failures
  // never affect certificate scan results or report generation.
  try {
    const synced = await syncCertificateHistory();

    if (process.env.STATEKEEPER_URL?.trim()) {
      console.log(`StateKeeper: ${synced} certificate event(s) synced.`);
    } else {
      console.log('StateKeeper URL not configured. Certificate history queued locally.');
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`StateKeeper sync unavailable. Local history preserved: ${message}`);
  }

  mkdirSync('reports', { recursive: true });

  const latest = getLatestHistory();
  const metrics = toStatseekerMetrics(latest);

  writeFileSync(
    'reports/statseeker-metrics.json',
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      source: 'Cert Sentinel',
      integrationStatus: 'export-only',
      metrics
    }, null, 2) + '\n'
  );

  writeFileSync(
    'reports/statseeker-metrics.csv',
    toStatseekerCsv(metrics)
  );

  const report = [
    '# Cert Sentinel - Infrastructure Certificate Intelligence',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    '## Current scan summary',
    '',
    '| Status | Domains |',
    '|---|---:|',
    `| OK | ${summary.OK} |`,
    `| EXPIRING | ${summary.EXPIRING} |`,
    `| INVALID | ${summary.INVALID} |`,
    `| UNVERIFIED | ${summary.UNVERIFIED} |`,
    '',
    '## Domain results',
    '',
    '| Domain | Certificate status | Risk | Risk score | Days remaining | Details | Issuer | Telegraph receipt |',
    '|---|---|---|---:|---:|---|---|---|',
    ...rows,
    '',
    '## Integration outputs',
    '',
    '- Historical records: data/certificate-history.json',
    '- Statseeker JSON export: reports/statseeker-metrics.json',
    '- Statseeker CSV export: reports/statseeker-metrics.csv',
    '',
    'Risk scores are Cert Sentinel heuristics, not official Statseeker scores.',
    'UNKNOWN means insufficient verification data, not zero risk.',
    'Receipt hashes are included only when returned by Telegraph.'
  ].join('\n');

  writeFileSync('report.md', report);

  console.log('\nSCAN COMPLETE');
  console.log(
    `Healthy: ${summary.OK} | Expiring: ${summary.EXPIRING} | Invalid: ${summary.INVALID} | Unverified: ${summary.UNVERIFIED}`
  );

  console.log('Reports generated successfully.');

  if (requestErrors > 0) {
    console.error(`SCAN WARNING: ${requestErrors} domain request(s) failed.`);
    process.exitCode = 1;
  } else {
    console.log('SCAN EXECUTION SUCCESSFUL.');
  }
}

main().catch(error => {
  console.error(
    `Cert Sentinel failed: ${error instanceof Error ? error.message : String(error)}`
  );
  process.exitCode = 1;
});

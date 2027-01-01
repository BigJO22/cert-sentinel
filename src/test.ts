import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { recordCertificate, getLatestHistory } from './history/tracker.js';
import { assessCertificateRisk, type CertificateStatus } from './intelligence/risk-engine.js';
import { toStatseekerMetrics, toStatseekerCsv } from './statseeker/metrics.js';
import { syncCertificateHistory } from './statekeeper/client.js';
import {
  askSslVerificationCert,
  evaluateSslVerificationResponse,
  getEngineConfig
} from './engine/client.js';

function loadDotEnv(): void {
  const envPath = path.resolve('.env');
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, 'utf8').replace(/^\uFEFF/, '');
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const key = match[1].trim();
    if (!key || key.startsWith('#')) continue;

    const value = match[2].replace(/^(['"])(.*)\1$/, '$2').trim();
    process.env[key] ??= value;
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

export interface CertCheckResult {
  status: CertificateStatus;
  message: string;
  intent?: string;
  minerId?: string;
  minerName?: string;
  costUsd?: number;
  signalHash?: string;
  verificationSource: 'engine-intent' | 'engine-unverified' | 'request-error';
}

export async function checkHostCertificate(host: string): Promise<CertCheckResult> {
  try {
    const askResult = await askSslVerificationCert(host);
    const evaluation = evaluateSslVerificationResponse(askResult.response, {
      intent: 'SSL_VERIFICATION_CERT',
      host
    });
    return {
      status: evaluation.status,
      message: evaluation.message,
      intent: evaluation.intent,
      minerId: evaluation.minerId,
      minerName: evaluation.minerName,
      costUsd: evaluation.costUsd,
      signalHash: evaluation.signalHash,
      verificationSource: evaluation.status === 'UNVERIFIED' ? 'engine-unverified' : 'engine-intent'
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      status: 'UNVERIFIED',
      message,
      verificationSource: 'request-error'
    };
  }
}

function markdownCell(value: unknown): string {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

export function getScanExitCode(requestErrors: number): number {
  // Certificate findings are reported but do not fail a completed scan.
  // Exit code 1 is reserved for actual request/execution failures.
  return requestErrors > 0 ? 1 : 0;
}

async function main(): Promise<void> {
  loadDotEnv();

  const domains = loadDomains();
  const warnDays = Number(process.env.WARN_DAYS ?? 21);
  const { url, apiKey } = getEngineConfig(process.env);

  if (!Number.isFinite(warnDays) || warnDays < 0) {
    throw new Error('WARN_DAYS must be a non-negative number.');
  }

  if (!apiKey) {
    throw new Error('TELEGRAPH_API_KEY is not configured (ANJOMAN_API_KEY is also accepted for compatibility).');
  }

  console.log(`\nCERT SENTINEL - ${domains.length} domain(s)`);
  console.log(`Telegraph Engine intent verification (${url})\n`);

  const summary = { OK: 0, EXPIRING: 0, INVALID: 0, UNVERIFIED: 0 };
  const rows: string[] = [];
  let requestErrors = 0;

  for (const domain of domains) {
    const checkedAt = new Date().toISOString();
    const result = await checkHostCertificate(domain);
    const risk = assessCertificateRisk(domain, result.status);

    summary[result.status]++;

    if (result.status === 'UNVERIFIED') {
      requestErrors += result.verificationSource === 'request-error' ? 1 : 0;
    }

    recordCertificate({
      domain,
      status: result.status,
      checkedAt,
      // SSL_VERIFICATION_CERT schema currently exposes only certificate_valid (boolean).
      // Expiry/issuer are intentionally unavailable until a verified schema/source provides them.
      riskLevel: risk.riskLevel,
      riskScore: risk.riskScore,
      minerId: result.minerId,
      minerName: result.minerName,
      costUsd: result.costUsd,
      signalHash: result.signalHash,
      verificationSource: result.verificationSource
    });

    console.log(`${result.status.padEnd(10)} ${domain} - ${result.message}`);
    console.log(`           Risk: ${risk.riskLevel} (${risk.riskScore ?? 'not scored'})`);

    rows.push(
      `| ${markdownCell(domain)} | ${result.status} | ${risk.riskLevel} | ${risk.riskScore ?? 'N/A'} | ${markdownCell('N/A')} | ${markdownCell(result.message)} | ${markdownCell('Unavailable (intent schema)')} | ${markdownCell(result.signalHash ?? result.minerName ?? 'Not returned')} |`
    );

    // Pause between domains to reduce rate limiting / burst pressure.
    await new Promise(resolve => setTimeout(resolve, 2000));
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
    '| Domain | Certificate status | Risk | Risk score | Days remaining | Details | Issuer | Engine signal hash / miner |',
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
    'Expiry date, issuer and days remaining are unavailable for the current SSL_VERIFICATION_CERT intent schema (boolean validity only).',
    'signal_hash is the Engine raw-answer hash (when returned); this app does not independently verify on-chain settlement.'
  ].join('\n');

  writeFileSync('report.md', report);

  console.log('\nSCAN COMPLETE');
  console.log(
    `Healthy: ${summary.OK} | Expiring: ${summary.EXPIRING} | Invalid: ${summary.INVALID} | Unverified: ${summary.UNVERIFIED}`
  );

  console.log('Reports generated successfully.');

  const findings = summary.INVALID + summary.EXPIRING + summary.UNVERIFIED;
  process.exitCode = getScanExitCode(requestErrors);
  if (requestErrors > 0) {
    console.error(`SCAN WARNING: ${requestErrors} domain request(s) failed. Scan completed with findings.`);
  } else if (findings > 0) {
    console.log(`SCAN COMPLETE WITH FINDINGS: ${findings} domain(s) reported INVALID/EXPIRING/UNVERIFIED. No request errors.`);
  } else {
    console.log('SCAN EXECUTION SUCCESSFUL.');
  }
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  main().catch(error => {
    console.error(
      `Cert Sentinel failed: ${error instanceof Error ? error.message : String(error)}`
    );
    process.exitCode = 1;
  });
}

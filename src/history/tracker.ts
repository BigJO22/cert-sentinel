import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { CertificateStatus, RiskLevel } from '../intelligence/risk-engine.js';

export interface CertificateRecord {
  domain: string;
  status: CertificateStatus;
  checkedAt: string;
  validTo?: string;
  daysRemaining?: number;
  riskLevel: RiskLevel;
  riskScore: number | null;
  issuer?: string;
  minerRank?: number | string; // legacy field retained for backward-compatible history records
  minerId?: string;
  minerName?: string;
  costUsd?: number | string;
  signalHash?: string;
  receiptHash?: string; // legacy field retained for backward-compatible history records
  verificationSource:
    | 'engine-intent'
    | 'engine-unverified'
    | 'request-error'
    | 'telegraph-specialist'
    | 'telegraph-unverified';
}

export interface HistoryEntry extends CertificateRecord {
  previousStatus?: CertificateStatus;
  statusChanged: boolean;
}

const HISTORY_DIR = path.resolve('data');
const HISTORY_FILE = path.join(HISTORY_DIR, 'certificate-history.json');

function loadHistory(): CertificateRecord[] {
  if (!existsSync(HISTORY_FILE)) return [];
  const parsed: unknown = JSON.parse(readFileSync(HISTORY_FILE, 'utf8'));
  if (!Array.isArray(parsed)) throw new Error('Certificate history must contain a JSON array.');
  return parsed as CertificateRecord[];
}

export function recordCertificate(record: CertificateRecord): HistoryEntry {
  if (!record.domain || !record.status || !record.checkedAt) {
    throw new Error('History record requires domain, status and checkedAt.');
  }
  mkdirSync(HISTORY_DIR, { recursive: true });
  const history = loadHistory();
  const previous = [...history].reverse().find(item => item.domain === record.domain);
  const entry: HistoryEntry = {
    ...record,
    ...(previous ? { previousStatus: previous.status } : {}),
    statusChanged: previous ? previous.status !== record.status : false
  };
  history.push(record);
  writeFileSync(HISTORY_FILE, `${JSON.stringify(history, null, 2)}\n`, 'utf8');
  return entry;
}

export function getDomainHistory(domain: string): CertificateRecord[] {
  return loadHistory().filter(item => item.domain === domain);
}

export function getLatestHistory(): CertificateRecord[] {
  const latest = new Map<string, CertificateRecord>();
  for (const item of loadHistory()) latest.set(item.domain, item);
  return [...latest.values()];
}

export function getAllHistory(): CertificateRecord[] {
  return loadHistory();
}

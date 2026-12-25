import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync
} from 'node:fs';
import path from 'node:path';
import { getAllHistory, type CertificateRecord } from '../history/tracker.js';

interface StateKeeperEvent {
  event_id: string;
  domain: string;
  status: string;
  checked_at: string;
  valid_to?: string;
  days_remaining?: number;
  risk_level: string;
  risk_score: number | null;
  issuer?: string;
  miner_id?: string;
  miner_name?: string;
  miner_rank?: string; // legacy compatibility
  cost_usd?: number | string;
  signal_hash?: string;
  receipt_hash?: string; // legacy compatibility
  verification_source: string;
}

function dataDir(): string {
  return path.resolve('data');
}

function outboxFile(): string {
  return path.join(dataDir(), 'statekeeper-outbox.json');
}

function syncedFile(): string {
  return path.join(dataDir(), 'statekeeper-synced.json');
}

function eventId(record: CertificateRecord): string {
  return createHash('sha256')
    .update(`${record.domain}|${record.checkedAt}`)
    .digest('hex');
}

function toStateKeeperEvent(record: CertificateRecord): StateKeeperEvent {
  return {
    event_id: eventId(record),
    domain: record.domain,
    status: record.status,
    checked_at: record.checkedAt,
    valid_to: record.validTo,
    days_remaining: record.daysRemaining,
    risk_level: record.riskLevel,
    risk_score: record.riskScore,
    issuer: record.issuer,
    miner_id: record.minerId ?? (record.minerRank === undefined ? undefined : String(record.minerRank)),
    miner_name: record.minerName,
    miner_rank: record.minerRank === undefined ? record.minerId : String(record.minerRank),
    cost_usd: record.costUsd,
    signal_hash: record.signalHash,
    receipt_hash: record.receiptHash,
    verification_source: record.verificationSource
  };
}

function loadOutbox(): StateKeeperEvent[] {
  const file = outboxFile();
  if (!existsSync(file)) return [];

  const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'));

  if (!Array.isArray(parsed)) {
    throw new Error('StateKeeper outbox must contain a JSON array.');
  }

  return parsed as StateKeeperEvent[];
}

function saveOutbox(events: StateKeeperEvent[]): void {
  const dir = dataDir();
  const file = outboxFile();
  mkdirSync(dir, { recursive: true });

  const temporaryFile = `${file}.tmp`;

  writeFileSync(
    temporaryFile,
    `${JSON.stringify(events, null, 2)}\n`,
    'utf8'
  );

  renameSync(temporaryFile, file);
}

function loadSyncedIds(): Set<string> {
  const file = syncedFile();
  if (!existsSync(file)) return new Set();

  const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'));

  if (!Array.isArray(parsed) || parsed.some(id => typeof id !== 'string')) {
    throw new Error('StateKeeper acknowledgement file must contain a string array.');
  }

  return new Set(parsed as string[]);
}

function saveSyncedIds(ids: Set<string>): void {
  const dir = dataDir();
  const file = syncedFile();
  mkdirSync(dir, { recursive: true });

  const temporaryFile = `${file}.tmp`;

  writeFileSync(
    temporaryFile,
    `${JSON.stringify([...ids], null, 2)}\n`,
    'utf8'
  );

  renameSync(temporaryFile, file);
}

export async function flushPendingCertificateEvents(): Promise<number> {
  const baseUrl = process.env.STATEKEEPER_URL?.trim();

  if (!baseUrl) return 0;

  const events = loadOutbox();
  if (!events.length) return 0;

  const syncedIds = loadSyncedIds();
  const remaining: StateKeeperEvent[] = [];
  let synced = 0;

  for (const event of events) {
    if (syncedIds.has(event.event_id)) continue;

    try {
      const response = await fetch(
        `${baseUrl.replace(/\/+$/,'')}/api/certificates/events`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(event),
          signal: AbortSignal.timeout(10000)
        }
      );

      if (!response.ok) {
        throw new Error(`StateKeeper returned HTTP ${response.status}`);
      }

      const result = await response.json() as {
        ok?: boolean;
        created?: boolean;
      };

      if (result.ok !== true) {
        throw new Error('StateKeeper did not acknowledge the event.');
      }

      syncedIds.add(event.event_id);
      saveSyncedIds(syncedIds);
      synced++;
    } catch (error) {
      remaining.push(event);

      const message = error instanceof Error
        ? error.message
        : String(error);

      console.warn(
        `StateKeeper sync pending for ${event.domain}: ${message}`
      );
    }
  }

  saveOutbox(remaining);

  return synced;
}

export async function syncCertificateEvent(
  record: CertificateRecord
): Promise<void> {
  const event = toStateKeeperEvent(record);
  const syncedIds = loadSyncedIds();
  const events = loadOutbox();

  if (
    !syncedIds.has(event.event_id) &&
    !events.some(item => item.event_id === event.event_id)
  ) {
    events.push(event);
    saveOutbox(events);
  }

  await flushPendingCertificateEvents();
}

export async function syncCertificateHistory(): Promise<number> {
  const history = getAllHistory();
  const events = loadOutbox();
  const syncedIds = loadSyncedIds();
  const queuedIds = new Set([
    ...events.map(item => item.event_id),
    ...syncedIds
  ]);

  for (const record of history) {
    const event = toStateKeeperEvent(record);

    if (!queuedIds.has(event.event_id)) {
      events.push(event);
      queuedIds.add(event.event_id);
    }
  }

  saveOutbox(events);

  return flushPendingCertificateEvents();
}

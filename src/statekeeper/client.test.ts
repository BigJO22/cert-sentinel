import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  mkdirSync
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const originalCwd = process.cwd();
const originalFetch = globalThis.fetch;
const originalUrl = process.env.STATEKEEPER_URL;

const tempDir = mkdtempSync(path.join(os.tmpdir(), 'cert-sentinel-statekeeper-'));
process.chdir(tempDir);

const { recordCertificate } = await import('../history/tracker.js');
const {
  syncCertificateHistory,
  flushPendingCertificateEvents
} = await import('./client.js');

const historyFile = path.join(tempDir, 'data', 'certificate-history.json');
const outboxFile = path.join(tempDir, 'data', 'statekeeper-outbox.json');

function resetFiles(): void {
  rmSync(path.join(tempDir, 'data'), { recursive: true, force: true });
  mkdirSync(path.join(tempDir, 'data'), { recursive: true });
}

function addCertificate(): void {
  recordCertificate({
    domain: 'example.com',
    status: 'OK',
    checkedAt: '2026-12-21T10:00:00.000Z',
    validTo: '2027-06-21T10:00:00.000Z',
    daysRemaining: 182,
    riskLevel: 'LOW',
    riskScore: 10,
    verificationSource: 'telegraph-specialist'
  });
}

function readOutbox(): unknown[] {
  if (!existsSync(outboxFile)) return [];
  return JSON.parse(readFileSync(outboxFile, 'utf8')) as unknown[];
}

after(() => {
  globalThis.fetch = originalFetch;

  if (originalUrl === undefined) {
    delete process.env.STATEKEEPER_URL;
  } else {
    process.env.STATEKEEPER_URL = originalUrl;
  }

  process.chdir(originalCwd);
  rmSync(tempDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
});

test('queues certificate history when StateKeeper URL is not configured', async () => {
  resetFiles();
  delete process.env.STATEKEEPER_URL;
  addCertificate();

  const synced = await syncCertificateHistory();

  assert.equal(synced, 0);
  assert.equal(readOutbox().length, 1);
  assert.equal(existsSync(historyFile), true);
});

test('delivers pending certificate events successfully', async () => {
  resetFiles();
  process.env.STATEKEEPER_URL = 'http://127.0.0.1:7860';
  addCertificate();

  let requests = 0;
  globalThis.fetch = (async () => {
    requests++;
    return new Response(
      JSON.stringify({ ok: true, created: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  const synced = await syncCertificateHistory();

  assert.equal(synced, 1);
  assert.equal(requests, 1);
  assert.equal(readOutbox().length, 0);

  const secondSync = await syncCertificateHistory();
  assert.equal(secondSync, 0);
  assert.equal(requests, 1);
});

test('keeps events in the outbox when delivery fails', async () => {
  resetFiles();
  process.env.STATEKEEPER_URL = 'http://127.0.0.1:7860';
  addCertificate();

  globalThis.fetch = (async () => {
    throw new Error('StateKeeper unavailable');
  }) as typeof fetch;

  const synced = await syncCertificateHistory();

  assert.equal(synced, 0);
  assert.equal(readOutbox().length, 1);
});

test('retries and removes pending events after StateKeeper recovers', async () => {
  resetFiles();
  process.env.STATEKEEPER_URL = 'http://127.0.0.1:7860';
  addCertificate();

  globalThis.fetch = (async () => {
    throw new Error('StateKeeper unavailable');
  }) as typeof fetch;

  const firstAttempt = await syncCertificateHistory();

  assert.equal(firstAttempt, 0);
  assert.equal(readOutbox().length, 1);

  let requests = 0;
  globalThis.fetch = (async () => {
    requests++;
    return new Response(
      JSON.stringify({ ok: true, created: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  const retry = await flushPendingCertificateEvents();

  assert.equal(retry, 1);
  assert.equal(requests, 1);
  assert.equal(readOutbox().length, 0);
});

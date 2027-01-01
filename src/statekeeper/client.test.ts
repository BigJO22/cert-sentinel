import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { syncCertificateEvent } from './client.js';
import type { CertificateRecord } from '../history/tracker.js';

function sampleRecord(): CertificateRecord {
  return {
    domain: 'github.com',
    status: 'OK',
    checkedAt: '2026-12-21T10:00:00.000Z',
    riskLevel: 'UNKNOWN',
    riskScore: null,
    minerId: '6292',
    minerName: 'TLS miner',
    costUsd: 0.01,
    signalHash: '0xsignal',
    verificationSource: 'engine-intent'
  };
}

test('queues a StateKeeper event locally when STATEKEEPER_URL is not configured', async () => {
  const previousCwd = process.cwd();
  const previousUrl = process.env.STATEKEEPER_URL;
  const tempDir = mkdtempSync(path.join(tmpdir(), 'cert-sentinel-statekeeper-'));

  try {
    process.chdir(tempDir);
    delete process.env.STATEKEEPER_URL;

    await syncCertificateEvent(sampleRecord());

    const outboxPath = path.join(tempDir, 'data', 'statekeeper-outbox.json');
    const outbox = JSON.parse(readFileSync(outboxPath, 'utf8')) as Array<{
      event_id: string;
      domain: string;
      status: string;
      signal_hash?: string;
      miner_id?: string;
    }>;

    assert.equal(outbox.length, 1);
    assert.equal(outbox[0].domain, 'github.com');
    assert.equal(outbox[0].status, 'OK');
    assert.equal(outbox[0].signal_hash, '0xsignal');
    assert.equal(outbox[0].miner_id, '6292');
    assert.match(outbox[0].event_id, /^[a-f0-9]{64}$/);
  } finally {
    process.chdir(previousCwd);

    if (previousUrl === undefined) delete process.env.STATEKEEPER_URL;
    else process.env.STATEKEEPER_URL = previousUrl;

    rmSync(tempDir, { recursive: true, force: true });
  }
});

test('keeps events in the outbox when delivery fails', async () => {
  const previousCwd = process.cwd();
  const previousUrl = process.env.STATEKEEPER_URL;
  const originalFetch = globalThis.fetch;
  const tempDir = mkdtempSync(path.join(tmpdir(), 'cert-sentinel-statekeeper-'));

  try {
    process.chdir(tempDir);
    process.env.STATEKEEPER_URL = 'http://127.0.0.1:7860';

    globalThis.fetch = async () => {
      throw new Error('connection refused');
    };

    await syncCertificateEvent(sampleRecord());

    const outboxPath = path.join(tempDir, 'data', 'statekeeper-outbox.json');
    const outbox = JSON.parse(readFileSync(outboxPath, 'utf8')) as unknown[];

    assert.equal(outbox.length, 1);
  } finally {
    globalThis.fetch = originalFetch;
    process.chdir(previousCwd);

    if (previousUrl === undefined) delete process.env.STATEKEEPER_URL;
    else process.env.STATEKEEPER_URL = previousUrl;

    rmSync(tempDir, { recursive: true, force: true });
  }
});

test('delivers pending events, records acknowledgements, and avoids duplicate queueing', async () => {
  const previousCwd = process.cwd();
  const previousUrl = process.env.STATEKEEPER_URL;
  const originalFetch = globalThis.fetch;
  const tempDir = mkdtempSync(path.join(tmpdir(), 'cert-sentinel-statekeeper-'));
  const calls: Array<{ url: string; body: string }> = [];

  try {
    process.chdir(tempDir);
    process.env.STATEKEEPER_URL = 'http://127.0.0.1:7860/';

    globalThis.fetch = async (input, init) => {
      calls.push({ url: String(input), body: String(init?.body ?? '') });
      return new Response(JSON.stringify({ ok: true, created: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    };

    await syncCertificateEvent(sampleRecord());
    await syncCertificateEvent(sampleRecord()); // same deterministic event_id; should not resend

    const outbox = JSON.parse(readFileSync(path.join(tempDir, 'data', 'statekeeper-outbox.json'), 'utf8')) as unknown[];
    const synced = JSON.parse(readFileSync(path.join(tempDir, 'data', 'statekeeper-synced.json'), 'utf8')) as string[];

    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'http://127.0.0.1:7860/api/certificates/events');
    assert.deepEqual(outbox, []);
    assert.equal(synced.length, 1);
    assert.match(synced[0], /^[a-f0-9]{64}$/);
  } finally {
    globalThis.fetch = originalFetch;
    process.chdir(previousCwd);

    if (previousUrl === undefined) delete process.env.STATEKEEPER_URL;
    else process.env.STATEKEEPER_URL = previousUrl;

    rmSync(tempDir, { recursive: true, force: true });
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { toStatseekerCsv, toStatseekerMetrics } from './metrics.js';
import type { CertificateRecord } from '../history/tracker.js';

const sample: CertificateRecord = {
  domain: 'api.example.com', status: 'OK', checkedAt: '2026-12-02T12:00:00.000Z',
  riskLevel: 'UNKNOWN', riskScore: null, issuer: 'Example, CA',
  verificationSource: 'engine-intent'
};

test('maps certificate record to Statseeker-oriented numeric metrics', () => {
  const [metric] = toStatseekerMetrics([sample]);
  assert.equal(metric.domain, 'api.example.com');
  assert.equal(metric.certificate_valid, 1);
  assert.equal(metric.certificate_risk_score, null);
  assert.equal(metric.certificate_risk_level, 'UNKNOWN');
  assert.equal(metric.certificate_days_remaining, null);
  assert.equal(metric.verification_source, 'engine-intent');
});

test('CSV escapes commas in text fields', () => {
  const csv = toStatseekerCsv(toStatseekerMetrics([sample]));
  assert.match(csv, /"Example, CA"/);
  assert.match(csv, /api\.example\.com,OK,1,,/);
});

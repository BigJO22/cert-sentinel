import test from 'node:test';
import assert from 'node:assert/strict';
import { toStatseekerCsv, toStatseekerMetrics } from './metrics.js';
import type { CertificateRecord } from '../history/tracker.js';

const sample: CertificateRecord = {
  domain: 'api.example.com', status: 'EXPIRING', checkedAt: '2026-12-02T12:00:00.000Z',
  validTo: '2026-12-10T00:00:00.000Z', daysRemaining: 7,
  riskLevel: 'CRITICAL', riskScore: 95, issuer: 'Example, CA',
  verificationSource: 'telegraph-specialist'
};

test('maps certificate record to Statseeker-oriented numeric metrics', () => {
  const [metric] = toStatseekerMetrics([sample]);
  assert.equal(metric.domain, 'api.example.com');
  assert.equal(metric.certificate_valid, 1);
  assert.equal(metric.certificate_risk_score, 95);
  assert.equal(metric.certificate_risk_level, 'CRITICAL');
});

test('CSV escapes commas in text fields', () => {
  const csv = toStatseekerCsv(toStatseekerMetrics([sample]));
  assert.match(csv, /"Example, CA"/);
  assert.match(csv, /api\.example\.com,EXPIRING,1,7,95,CRITICAL/);
});

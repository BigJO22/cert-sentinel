import test from 'node:test';
import assert from 'node:assert/strict';
import { assessCertificateRisk } from './risk-engine.js';

const NOW = Date.parse('2026-12-02T00:00:00.000Z');
const expiryIn = (days: number) => new Date(NOW + days * 86_400_000).toISOString();

test('scores a healthy certificate with more than 30 days remaining as low risk', () => {
  const result = assessCertificateRisk('example.com', 'OK', expiryIn(60), NOW);
  assert.equal(result.riskLevel, 'LOW');
  assert.equal(result.riskScore, 10);
  assert.equal(result.daysRemaining, 60);
});

test('scores a certificate expiring within 14 days as high risk', () => {
  const result = assessCertificateRisk('example.com', 'OK', expiryIn(10), NOW);
  assert.equal(result.riskLevel, 'HIGH');
  assert.equal(result.riskScore, 80);
});

test('scores invalid certificates as critical', () => {
  const result = assessCertificateRisk('example.com', 'INVALID', undefined, NOW);
  assert.equal(result.riskLevel, 'CRITICAL');
  assert.equal(result.riskScore, 100);
});

test('uses unknown rather than zero risk when verification is unavailable', () => {
  const result = assessCertificateRisk('example.com', 'UNVERIFIED', undefined, NOW);
  assert.equal(result.riskLevel, 'UNKNOWN');
  assert.equal(result.riskScore, null);
});

import type { CertificateRecord } from '../history/tracker.js';

export interface StatseekerMetric {
  domain: string;
  certificate_status: string;
  certificate_valid: number;
  certificate_days_remaining: number | null;
  certificate_risk_score: number | null;
  certificate_risk_level: string;
  certificate_expiry_timestamp: number | null;
  certificate_last_checked: string;
  certificate_issuer: string;
  verification_source: string;
}

export function toStatseekerMetrics(records: CertificateRecord[]): StatseekerMetric[] {
  return records.map(record => {
    const expiryMs = record.validTo ? Date.parse(record.validTo) : NaN;
    return {
      domain: record.domain,
      certificate_status: record.status,
      // Preserve historical meaning: legacy scans marked EXPIRING as valid-but-expiring.
      // New Engine SSL_VERIFICATION_CERT responses are boolean validity only and do not produce EXPIRING.
      certificate_valid: record.status === 'OK' || record.status === 'EXPIRING' ? 1 : 0,
      certificate_days_remaining: record.daysRemaining ?? null,
      certificate_risk_score: record.riskScore,
      certificate_risk_level: record.riskLevel,
      certificate_expiry_timestamp: Number.isFinite(expiryMs) ? Math.floor(expiryMs / 1000) : null,
      certificate_last_checked: record.checkedAt,
      certificate_issuer: record.issuer ?? '',
      verification_source: record.verificationSource
    };
  });
}

function csvCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toStatseekerCsv(metrics: StatseekerMetric[]): string {
  const columns: (keyof StatseekerMetric)[] = [
    'domain', 'certificate_status', 'certificate_valid',
    'certificate_days_remaining', 'certificate_risk_score',
    'certificate_risk_level', 'certificate_expiry_timestamp',
    'certificate_last_checked', 'certificate_issuer', 'verification_source'
  ];
  return [
    columns.join(','),
    ...metrics.map(metric => columns.map(column => csvCell(metric[column])).join(','))
  ].join('\n') + '\n';
}

export type CertificateStatus = 'OK' | 'EXPIRING' | 'INVALID' | 'UNVERIFIED';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | 'UNKNOWN';

export interface RiskAssessment {
  domain: string;
  status: CertificateStatus;
  riskLevel: RiskLevel;
  /** Null means the risk could not be quantified; it does not mean zero risk. */
  riskScore: number | null;
  daysRemaining?: number;
  validTo?: string;
  reason: string;
  assessedAt: string;
}

export function assessCertificateRisk(
  domain: string,
  status: CertificateStatus,
  validTo?: string,
  now = Date.now()
): RiskAssessment {
  const assessedAt = new Date(now).toISOString();

  if (status === 'INVALID') {
    return {
      domain, status, riskLevel: 'CRITICAL', riskScore: 100,
      ...(validTo ? { validTo } : {}),
      reason: 'Certificate was reported invalid or expired by the verification result.',
      assessedAt
    };
  }

  if (status === 'UNVERIFIED') {
    return {
      domain, status, riskLevel: 'UNKNOWN', riskScore: null,
      ...(validTo ? { validTo } : {}),
      reason: 'Certificate could not be verified; unknown must not be interpreted as safe.',
      assessedAt
    };
  }

  if (!validTo) {
    return {
      domain, status, riskLevel: 'UNKNOWN', riskScore: null,
      reason: 'No certificate expiration date was supplied by the verifier.',
      assessedAt
    };
  }

  const expiration = Date.parse(validTo);
  if (!Number.isFinite(expiration)) {
    return {
      domain, status, riskLevel: 'UNKNOWN', riskScore: null, validTo,
      reason: 'The supplied certificate expiration date could not be parsed.',
      assessedAt
    };
  }

  const daysRemaining = Math.floor((expiration - now) / 86_400_000);
  let riskLevel: RiskLevel;
  let riskScore: number;
  let reason: string;

  if (daysRemaining < 0) {
    riskLevel = 'CRITICAL'; riskScore = 100;
    reason = 'Certificate expiration date is in the past.';
  } else if (daysRemaining <= 7) {
    riskLevel = 'CRITICAL'; riskScore = 95;
    reason = 'Certificate expires within 7 days.';
  } else if (daysRemaining <= 14) {
    riskLevel = 'HIGH'; riskScore = 80;
    reason = 'Certificate expires within 14 days.';
  } else if (daysRemaining <= 30) {
    riskLevel = 'MEDIUM'; riskScore = 50;
    reason = 'Certificate expires within 30 days.';
  } else {
    riskLevel = 'LOW'; riskScore = 10;
    reason = 'Certificate has more than 30 days of remaining validity.';
  }

  return { domain, status, riskLevel, riskScore, daysRemaining, validTo, reason, assessedAt };
}

# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-02T14:28:29.792Z

## Current scan summary

| Status | Domains |
|---|---:|
| OK | 1 |
| EXPIRING | 0 |
| INVALID | 1 |
| UNVERIFIED | 0 |

## Domain results

| Domain | Certificate status | Risk | Risk score | Days remaining | Details | Issuer | Telegraph receipt |
|---|---|---|---:|---:|---|---|---|
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5eb2bcc46dd2a4a398f5f98c1fa05b5c5c3f275b9218f0ce535a5814c9f33dfb |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x463acf5b48d0470452ed2d95fffc75ba171b863c2abc3978b88c7cb08d676f8f |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
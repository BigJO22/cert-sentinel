# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-16T20:51:03.066Z

## Current scan summary

| Status | Domains |
|---|---:|
| OK | 7 |
| EXPIRING | 0 |
| INVALID | 1 |
| UNVERIFIED | 0 |

## Domain results

| Domain | Certificate status | Risk | Risk score | Days remaining | Details | Issuer | Telegraph receipt |
|---|---|---|---:|---:|---|---|---|
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe7bf14448713daca7f64a45d54e954917b4ece24d28c1bef1af1347063c3f636 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x6e0c94d561f703cd85788900a294297900ec14770298eede043587b3f9eafb11 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7ae7cf22a6b4f7f957eb344e6e6b710b03673c6be8cfca7f9fef0e8c33ab4b83 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb03171c66c3eb1a27a7f8dbe92208f940e65f9c01a714dafe9f8c6c72e99bec4 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x99a67ed1028d32a0930f5b5397271dd1d2d358debe36ff9c1a0ed08fc104cb5d |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x84230145390c9ee90a5f7133ab8f8a6d881e1f5719ca60eb8c80fbc2e94e5554 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5690b4d7b253c02dd97de64f74eb69b6792df766d9f3870025e21c8ffe1e424f |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x08ee9696fd2898a269457426c9dfe271e02af60ccf42dcb830d732df385964d1 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
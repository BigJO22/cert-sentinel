# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-08T23:12:55.471Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x4308d8c9a6989a2e85203306f4d4315c2809b44ea964829afa6fa4196cca4fa2 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x67c1884bdd9412c2af51a36bfb2510d8dd137bfc7d59732462ee8a7a3015553d |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x2675dca0888ad495daf19bd16e24978a42279b8a6fabd53fc4a67a5615b6ecd3 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x827ddc467ab108cc179fb111d5584220ded7bd360e8c9227897e057785a2aafe |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x2c015e8ce5a9aeb2ed4afb8205107b075707ab262f0a9674d435cd4ccd9e6e7c |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xba5218e015a421eefd5d8dfc84ac66d255801cc0e7d90ff0adff1051226f2e6f |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x83aae7863838a73a2068507c6cf66419fa59c992478091274bbaf424ec131826 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x1bdea458ddd11bd497d16a2f95f53d0fa9e8f965f99ff287d7a2151ca9c261fa |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
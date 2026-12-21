# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-21T04:16:04.411Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x46f95c497282c543382d5a4506365591dca0c3af90f94dae72e0705a2172d298 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xda102d7c4bc8e587a5d359a0aa4e08aff72871858a76da77b26453ebbdcc36ab |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa9baff33cd07c29322e7ba7636527f4e3c8711d7906076ec7bbf815c60b1040c |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe471ab884b2003064a7b67ec35c7a647b7cb47f77522a1ad68f493c2ae79477c |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe22d3a79ebf6dba32a1e211c1e84fb48e6462fb9bd23aff3d626bdf8e2c472cd |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xd9560b76e75e75cb896334e657acde5aed8d3bb7d9cd66c960dfa48e0b9a15ba |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x4ffb8e2052a5f877783ba9775b8d570434b06e3d8a03c9a22e60b90642033583 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb95a5cf6a1098e9da5853776479eedad0499569b18135be652e695416cc47f6d |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
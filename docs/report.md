# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-17T17:43:50.798Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x76f571d71d8127db188b7a73050a6146af70ce9bed77c1f524eb60c0896f8dc6 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x1b462b209729f7f247ad08a7ba7dfb721eae681bb531d803b882a66eeeb3d2b6 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xeb5bfebaf2b106e139a1177decb0b5b90e844ec2263d7eac0a9cb737b853e2b9 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x20e032762a64b2f46c1ae32335fe811d6b408912dba31dd8b3e5e71ef1065486 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8ec4a7af8eee7224ac931362455e66d9b631b89347f5f33c8133f3b8c47832ad |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x185bb15a1c50349c4282b166e5b8ed538c7ede157bcff6485faffc30a6e0401c |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8aa8436c18dbb06e5a967a04390c479755e5509a0f6cd042301218b895f6d275 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x33968e3d3ddba260646233599a250fee5a341deda455a3699f6e04d8949add7c |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
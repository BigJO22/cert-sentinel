# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-16T05:39:33.033Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xda6454c067040c4f3eef372f172e61c3f9b9e2609a4539e578670f83e83d237d |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x21eab5408b63fddcbccec00623338cc9d6fcf5d0f1b0709ebbb0532de1fce8fe |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x2867b17361a1b2bc456a4ee3748754d44b693a7cf938801b671c84c8faa8e21b |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8035e59e4ac383a25867333075597922728bff2ba75ecab8f42aabdbf729011e |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa6e0cb2c95d887ae4477f7de49c462075be0977dce20ec4e9df298cf219a8c50 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xf68caf6a4db5040e3486167a163e2eb9b4f941488184ecd1c43e453824dffe13 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xf5c40daf2da0f57d59021d43f023d4da36aec4b6d63bf21eae6e8fc3b7a7e4fd |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7710fb7b383dabfebc6b7524f56ac48d5df838cafcff512faf1fea500c12a175 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
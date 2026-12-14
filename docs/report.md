# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-14T03:24:32.410Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x31b3b6dd1d0d104973aaa1de5120a8abdbb3454b459e75c5b9b998ab868dc246 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x4d6d39a8f4e7416ffe75d7c8ef45b6c124239d5a0b39de79598b95ddcc61a363 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xdd103fc1c165bd306ee2f88dac5a8bccec9a8f87744dad0e7f402ff1c41594ca |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x259f72137c3fbe56d23872614f7d41bdad823a15210b9aa1d9588cf27a0a6796 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5bdcd62c422313e0ba1f134476783744ff3d0240b0977b00106f8902ca6f7da1 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x4f488ed4572e4d6f02dcdfa49001bedf07b8f1e6f74258d63f0f0a98251949a8 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x9c2a4b6db8434f4363400806de40686c4cba44c7c28629c58d2520c2c4589cd0 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xc53e9c1291dd026cb8e3ea2478ce4e653145e669e60dcf06d804782a69b8b514 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
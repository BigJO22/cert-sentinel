# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2027-01-01T03:56:21.011Z

## Current scan summary

| Status | Domains |
|---|---:|
| OK | 7 |
| EXPIRING | 0 |
| INVALID | 1 |
| UNVERIFIED | 0 |

## Domain results

| Domain | Certificate status | Risk | Risk score | Days remaining | Details | Issuer | Engine signal hash / miner |
|---|---|---|---:|---:|---|---|---|
| github.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x822c10fb66ddc5ebb881b8a306f025b18229512bf72b7570c313dcbd6a53dbd1 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | Certificate reported invalid or untrusted by Engine intent response. | Unavailable (intent schema) | 0xf4451f7ff8cad4b151072d25d532ba70a75686725545ec307decc5671f9e8b12 |
| google.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x4500c964cd94e888fdb98211b22d191b29345660af61dc19ea5239d5a5531f61 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0xf74bbbe0f349d0d7fd75a41373b0dade56ea6dcde9f4ba21981a21754193f172 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0xb4dbebd9b05153378c50f769fd69a8fc115cd299e6ba9c0650ebba6a90184bce |
| amazon.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0xa81fa42e1dc0cda10bdbac066da5403e1722590e961f0d7586c1ec226e501481 |
| binance.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x6daefd6407df70a386dcc336fecfbb7cbcb183f044fcc5741f6210eb75716a1c |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x12f26501f97fe7a5e3328ac342bf1adba8536a82822f88175febe57a0d7d208f |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Expiry date, issuer and days remaining are unavailable for the current SSL_VERIFICATION_CERT intent schema (boolean validity only).
signal_hash is the Engine raw-answer hash (when returned); this app does not independently verify on-chain settlement.
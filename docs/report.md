# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2027-01-01T03:10:41.162Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x60bc0055ba6684c2ac3c2657fe12305ed538bf2714e9d7307b0fa34b46d6e789 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | Certificate reported invalid or untrusted by Engine intent response. | Unavailable (intent schema) | 0x1fa97f3c1dd4097eb7213d66d2a1de78feb5b9e2d14e8d3084cfaeb15dd45f46 |
| google.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x5b37fb3e34322cec0700c90bb0472fcfbf7a3b352387a43efce8e6ac966742b4 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x9ce9efa2a4221e22599f144f0681dea37ac3b78863ef524fe6aff95267c48e4d |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x095310d8bff340358a41576ab4804a4fa7f336e5412519e026507dca2cf02dc1 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x2dc3712b70d0d3f7950a9579599fe284f08ce685db00dbea3a1a810f67a72f8f |
| binance.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x4354b8ecee8a8e9913df695b472e737786eaa67394c1e22c589e992bdb2fdb2f |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x2b0db63ad57552200378f00269c8db5c33e0e3548d828069f965d0a839154f13 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Expiry date, issuer and days remaining are unavailable for the current SSL_VERIFICATION_CERT intent schema (boolean validity only).
signal_hash is the Engine raw-answer hash (when returned); this app does not independently verify on-chain settlement.
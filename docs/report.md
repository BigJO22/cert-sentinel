# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2027-01-01T03:39:41.794Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0xf45315d88718a46e3e3b60763af5a41c37e5ba63f25ae01332283242388ec0e2 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | Certificate reported invalid or untrusted by Engine intent response. | Unavailable (intent schema) | 0xc37228508e9aee2f8537ecf1c254752492d1dca5fcc7db3cdab571fe3b516408 |
| google.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0xc2b864b9617b7505f919c39a1aa56862b9a68601ba14eb7fbed3dc8e8e412079 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x580e52beab179f932362b8afa6a9496f2b1422a58c5ff52d192cf0acfd813a8c |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x56c8cc6e1f8dff7c15d39cdaa748136d23b44f77323a7c73a6605075320d954c |
| amazon.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x7d7d3e17194d3d76df0ea46366a0ca19de5f21999bd6e8fb0f80bbeb76dd2285 |
| binance.com | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x6a614c55fec1ae4b5b6f1a525693c395e2d63a1ee57ffc09f2e4736708e78f87 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Certificate reported valid and trusted by Engine intent response. | Unavailable (intent schema) | 0x87d4ba55feff7d1831f21cd19e66b252c3bd5179f91830ee8d8aa1abbc06ecba |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Expiry date, issuer and days remaining are unavailable for the current SSL_VERIFICATION_CERT intent schema (boolean validity only).
signal_hash is the Engine raw-answer hash (when returned); this app does not independently verify on-chain settlement.
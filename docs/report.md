# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-20T16:56:21.573Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x736be0c7abe31a267d4326871c46fe31398ee414aae8a8deb0d5fc5aaba18859 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x59700d71b3fb1d666335ebc0cb3b6b0207846e1804ef00d12aa59fcce606ce46 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x111e141c2c72c8cb9469de5534089f2eebe9565db40f0b962fb9b3251f68c322 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x0ed9c05dcbfedde3bdd7c896353f9a2bdbbb5ba986167a0fc049862cbff55993 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3a586426fb41e59727aeb98fa95224cad452c5d60a1b1a50687b27d013477d04 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x575169219c4e2e5c505ab99ab3978e41c55f4db0d30d9317f711e5a9785e67ba |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x1fe9bcdcb966627ec72f295b3ac888af760c7ce82946ec1ebd4ca1196cc5f196 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x2b17228bdd185b0ee228d85a3d89fc493f203595570e0ccdf35369f4e711427d |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
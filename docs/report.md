# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-05T06:20:29.427Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xc118a49ea6316b3f9078c7264a7a9769a9c645637f606baf967ebe5f8c4bf9dd |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xdcf32be6042f349e35d963bd73331e7708701befde23316e4050109811bdc3f5 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x270684701cae22ce36f67687132a36533ffebb0ef56e0830b77043d7d4dfe786 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x2f6501fa01121aa8a86e3d642d3a79a9f35548243d5a9b9439684ec6b75bd1d6 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5b02a822187c52220edfb46c79230ecedad87f8b9eabd00bf1089d5264a051af |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x400660d4304dc6cee6bb625ff4de640664b2b6dd90cf879fef4fed3d2c27980f |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x1e4bfa4340eea04baaad548224687dd927a65230dbcbaba697f3749d36728364 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe6af80256b6922bed9178ddc46ee327e41001719073f5f946a511b2480aa56a0 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
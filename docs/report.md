# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-20T03:52:49.988Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb5c3c678dcc1885ff50e8afea0017812c1f04f0af16e6f1ed7769b43d3116a71 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x5007d155ef6efd57f822149b1621ae79a6a2c588edabb500849f9c2507e1ff55 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xc84eba3020c64b4f8aa45668f45169bc98de59b3e6c81f24f6f27175ce715a1f |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x06763e472001028bc56f0c90823dc72210b8d2a5be8f9049fbe5edbe95f0bee7 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x1a0f3df6285758dfb3f0e0a4c7d8a8cb541ab79749b66c5d2305a63fa7feb0df |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe1fb52a6c6714f976148f7d2b5662903ce8d0692a103bf0a3cbcebbb48bd7fd0 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3a17960bbedd4dd0898ec33dd8b0fbfbaee9c71d7fe3190c1ca50d1ce9a476e1 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7a824a71425c29c2ae71b21d284ad6eff5877ea8400016ceeb652585c06c9a47 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-08T01:25:19.518Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x12f7f413ee25f4627138992906d75f26c4b2c71b487a9d901bebc97f389ecd47 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xfc0b89f5399b0fee56ade70eff04779254ed923900f8b93d5c11c445ff3a5381 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa445aa1cb1227d9b799c42b9dca5fc88f52e5387c87cdaf2f3675ec52432231b |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xd01e1a39ecb3da592bad6a11fb89506c5aff6d6499773b30ddbdf5f413e20a23 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x904d6e099d5cc071ccecf39170c858b0858eba80ed4a916332c41f2119dbdbb7 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xba62bf1097bb3841c4599ed32850407076daa145da416faab8283850835a3675 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3876e3d854b749666a350696b77eaec967d83d09ad697f43d22cfb6b5e569955 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x686bf38b8618400df98c5d06b316c42ff029ad8f39aad4619d2034aa869473a7 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
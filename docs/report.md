# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-05T19:57:23.697Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8224e1e2361758629efd4948891fb9a5b114a448f1a490b5ffb1078c2ea9ac4c |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x382f9b68c8f5c304d5d773f48e2ef80135c96c505670cf4a900beb549693f85d |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x086b3ca21c04cf5a822842e4fe22437a26fee9eb841a30409d67d67717d81d11 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x857200f14969ac63203375b68db95b964ec5da6f1fa02243f5ba1fb2c00bb3cb |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x35536939f1b34bbcdbed31db3ae594e846875c307648394e3940059abc4c4854 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb6028536ce01b417d60cc4e16834dee8ed9e3a86ec6974a6724cd79364772384 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa6901f1ca3a0c5e480494e8de524737facb0d008450569930e67027254438ce4 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xfc0d965d0e4f49c2744525ae143c4fbdf9ab511b3e87fe10342af104c7390caf |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
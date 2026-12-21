# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-21T20:52:24.168Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7f95c60885da8fdafcf207bb6bc76decfa6dc46cb3be44d7e6eceaa773bb6d07 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xda725195cf5bfe313776b5901421527b842ba2ec10dd1d2d5dcd281f85f5188d |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7e97222b8ab75f46430bb1a16525a0c3111b222580eaca08afe4f699b2313076 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3ed1b6f888b4d6a7a197f69acd7e242aff3eceb8021351a3b5612cfd6e0cdce7 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3bd20baf310252d1041ae45bd2c3cff4ec4f30ce8fdd0149ce27b002f99f2190 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x78691fd394210d88940d4b5396a1c45efa185aced380aebc31bd28ab9819661b |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x1ffe0af8afc515cbfe72bf723ae75cfde0a2a78b371b03393574ab1cccc99fc2 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x80426c575fa56513c7864e0649626d37b985a303cf083e53374a32a9657cd5bc |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-22T05:45:45.066Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xdf3585c68045e27afe05e67254fb36a9003fce4997638c7c828ae650f38e1e07 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xcc072c0a1a7fb48c142e315ddb31f6d616b0ae3ea6062e09e1de309b25ef927d |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x0b224794992931d5732da704dc8d9f46113978a5d4c1436fb7070a81dccc7325 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8f98a07a1ee1109183e21d8902f5e44709b5f4dd0e1aaf7654d5f7575ea6f8e2 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7e77119f220f8119c5cf7a03ec3750307e1ef37139b8b42bfd55722895c1cc09 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xd86d737b08ebc82cab51306ea88c635c08ba1ab3107a73069b33e979ecd811fc |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x052a184bf23ade62ad73d1018102dc29a259d2e72d6de37bc1e073a8a8db0d8e |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa88c7c94fc5a9ac5ae38868703c00ae80e8a2f71eb7dc3615fe7fb6683324d69 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
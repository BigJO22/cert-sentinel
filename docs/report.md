# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-12T05:16:07.167Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x25f70d28d0611db90ca11c4ffdce62197707ef2def19ef3e46c20be555776a6e |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x007d5f7871eb6cfa5e66e1bbb6225965b5e09dec51a58a66cecc334359ec4efa |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x561c581a6803eaa828cd222a9a0aa3c00bee74143af90ab169505c09f32f34f6 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xec2a0a26e55a5b1b52cc527916e088c25cf137df1e83458edb68da6dd04366b8 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe3db809689b666677e3905047889ec949dbecb1a3245afa465a890e1263d71a6 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x85a4e05a59d6472740f506103257656e110a7efbd7848dc63d875a987ca84b76 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x00037a464b1be0f2d9f50486bb0d4f20607c966bfda124866c5ef5864267ee73 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x6d42126c426ac637fdd284a87ab7cef113d27aa13ac8072981e6ad44dc2ca492 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
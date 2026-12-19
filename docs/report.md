# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-19T04:04:50.657Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb74d6d2b4997123ae6e4b07db01de0b139622b4c258777e2af3e6fd380d6cd6a |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x5f382ca4546b38e0112755274dcd63e451e52135c7ff1918ccb89dffe4f8c429 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x060eb29c841c2cfdd0d4e37d9405dbd448b4ea1e848ecac51824f1628c1e76b9 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x6e3caa264dd8545cac65a3dd8d1aaf97caaace7baa4c513a10ebe26b1aeaede6 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x0ab4a0b988c74d247996fea2b581b6eb50ffc30580c442c0079d987d59d09082 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb5084607a6dd3dfccb3e2660162afa043970e70652a6f282cbc507f1c7ac36f6 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x06821ce9fe675a71eec22d1085bb09575a250697e4a87c4c20f482df09f1018e |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb35ae370d11d2bb8a7c10e37d9189591dab9a454de3c3945eedf2476655ca04b |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-27T04:37:38.060Z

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
| github.com | OK | MEDIUM | 50 | 30 | 30 day(s) remain (expires 2027-01-27). | Sectigo Limited | 0xbebddc1338e2d364c8d32b5ca26283d589cef69f45afa81fce613b096ffe2294 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4278 | expired | COMODO CA Limited | 0x6f16f39d8590e16b027d66715a14fb17ed3cf714f32461565784a83bc9415f0d |
| google.com | OK | LOW | 10 | 56 | 56 day(s) remain (expires 2027-02-22). | Google Trust Services | 0x3802865e229d0df5e011cee11fbc42a62dc4a691c9d0ec96729b7d8285b57cd7 |
| cloudflare.com | OK | LOW | 10 | 35 | 35 day(s) remain (expires 2027-02-01). | Google Trust Services | 0x9da687e4b14160afc0dabb03758ad30ddaabf2ebb5f60b86955b70521161c6b2 |
| microsoft.com | OK | LOW | 10 | 79 | 79 day(s) remain (expires 2027-03-17). | Microsoft Corporation | 0xd31ae7478fdf2b025e2e5d0bbdc31378f43cbbe4e25d6dbcf8ca8448f675e328 |
| amazon.com | OK | LOW | 10 | 98 | 98 day(s) remain (expires 2027-04-05). | DigiCert Inc | 0x491cd966d67b6b9de85a49bf65edf11d7498c8b367958bbdc8b31f8aff56fda3 |
| binance.com | OK | LOW | 10 | 160 | 160 day(s) remain (expires 2027-06-06). | DigiCert, Inc. | 0xcd97c8163f4935e2cc18d07c38cf2b3c74d0ac41415b4ad99a78da7f1e52950e |
| ethereum.org | OK | LOW | 10 | 58 | 58 day(s) remain (expires 2027-02-24). | Google Trust Services | 0xa08bcb8cd05aac03c548085a6a4f2aeaf600af6c2199910bc52f82894b354164 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
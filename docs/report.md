# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-09T09:58:37.680Z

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
| github.com | OK | LOW | 10 | 49 | 49 day(s) remain (expires Jan 27 23:59:59 2027 GMT). | Sectigo Limited | 0x12a0a7cea8e7f3c3900c8d666ca70cc4fbcd821d26fc878aa46ec3b1e7789056 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4259 | expired | COMODO CA Limited | 0x7b34c0ec44c83d61f8710580cdb7993b7439a8e20c41d197314a172563f255c1 |
| google.com | OK | LOW | 10 | 47 | 47 day(s) remain (expires Jan 26 08:26:49 2027 GMT). | Google Trust Services | 0x0902c21c635590ab3aa0b60b7e664698ee757bbb23eb89ae8febd1d2b5c83a3a |
| cloudflare.com | OK | LOW | 10 | 54 | 54 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x8e4c5e4a294b34d4bbafb65662fafac335ea71c034ae252b8a5dead17bb04f74 |
| microsoft.com | OK | LOW | 10 | 97 | 97 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x6cc0226fb7b6ee321d1eac61a5a47c5c2f00b6627b11096b1989c938cd8c9385 |
| amazon.com | OK | LOW | 10 | 117 | 117 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0xd6f352c31c9e214d1d94a0236537c88ad9495bad52dd0ceb842ec3e6019a032c |
| binance.com | OK | LOW | 10 | 31 | 31 day(s) remain (expires Jan  9 23:59:59 2027 GMT). | DigiCert Inc | 0x1de2e5a46f7fe635ab7878fbdbad1ed875c82c092bbf2766481711b4f1dd91cf |
| ethereum.org | OK | LOW | 10 | 47 | 47 day(s) remain (expires Jan 26 08:37:14 2027 GMT). | Google Trust Services | 0xdd3a419dcab9f38ad6c4b36bf10374bf10b4257ef1c49e65ec3b210831ae29fe |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
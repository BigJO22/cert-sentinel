# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-04T13:23:56.726Z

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
| github.com | OK | LOW | 10 | 54 | 54 day(s) remain (expires Jan 27 23:59:59 2027 GMT). | Sectigo Limited | 0x408168ca7d81564b49b48706c0bcc1e4d7e427bd3f7d6746a8ab49c479e399ab |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4254 | expired | COMODO CA Limited | 0x2164d8759fb531579df489021b3d4569c8ce16826444cf639568b169942f026b |
| google.com | OK | LOW | 10 | 52 | 52 day(s) remain (expires Jan 26 08:26:49 2027 GMT). | Google Trust Services | 0x175d76ddd9d79e659b9bcd8e644ea6d0c893b85d4160c0b7f1cadf9d4d51b735 |
| cloudflare.com | OK | LOW | 10 | 59 | 59 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x6837d420832202ac94c92cb381e37478908e464251422d1d9d686047bb4d7ff5 |
| microsoft.com | OK | LOW | 10 | 57 | 57 day(s) remain (expires Jan 30 14:50:49 2027 GMT). | Microsoft Corporation | 0xf06891115927dcedfa7116fc1ac70b9fe1204fe4ae366684f9f2bdb41b73b375 |
| amazon.com | OK | LOW | 10 | 122 | 122 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x705a7f9c3a0e0e4f8004470e89d44b5a7debcb8f647dbf55982431de951ead66 |
| binance.com | OK | LOW | 10 | 36 | 36 day(s) remain (expires Jan  9 23:59:59 2027 GMT). | DigiCert Inc | 0x6c96ff49213b1451903a5770d25f6cc7b54a92f5e8886ecfc1e36bf7b6d03c49 |
| ethereum.org | OK | LOW | 10 | 52 | 52 day(s) remain (expires Jan 26 08:37:14 2027 GMT). | Google Trust Services | 0x7484485189b6c264cb5caa975ef269a7903519f1a36a2e05883c741b78066b1c |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
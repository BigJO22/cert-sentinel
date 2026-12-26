# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-26T17:25:56.586Z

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
| github.com | OK | LOW | 10 | 31 | 31 day(s) remain (expires 2027-01-27). | Sectigo Limited | 0xf0161eeeba5bb1139d1a1d31773db38ab0e80b9154e902cf1746c3a9a02240d3 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4277 | expired | COMODO CA Limited | 0xd8e5aefc28a401bda0cc646463d8176ee23441f00ff8433fffc078bb484dd119 |
| google.com | OK | LOW | 10 | 57 | 57 day(s) remain (expires 2027-02-22). | Google Trust Services | 0x6d8622639e489a8eaca15ea68725cb4a27d1757c42dbd2c06ab697be09800ac6 |
| cloudflare.com | OK | LOW | 10 | 36 | 36 day(s) remain (expires 2027-02-01). | Google Trust Services | 0xc112dda2f9758bc60df8ebf85fa93ed57d0d5e7cd3e4d06a9adf5b003a44d5bc |
| microsoft.com | OK | LOW | 10 | 80 | 80 day(s) remain (expires 2027-03-17). | Microsoft Corporation | 0xc00506bd51e1107182142aba66b7c91af9b6b6c6217a3e9261aed81c2c3fcb76 |
| amazon.com | OK | LOW | 10 | 99 | 99 day(s) remain (expires 2027-04-05). | DigiCert Inc | 0x8549a8431ebee35e09070b53425dd3f325022fe32a52394e92ffc782d509c241 |
| binance.com | OK | LOW | 10 | 161 | 161 day(s) remain (expires 2027-06-06). | DigiCert, Inc. | 0xa960771ff46cfed1955ef998e2aa5f60499c230d47dcb125f2ef730e3ccf02e7 |
| ethereum.org | OK | LOW | 10 | 59 | 59 day(s) remain (expires 2027-02-24). | Google Trust Services | 0x743d4d00e418d08989fe126b057254c4e8ef0f17bab8593d3c172e221d4698a4 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
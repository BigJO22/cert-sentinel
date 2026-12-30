# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-30T19:08:04.532Z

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
| github.com | OK | LOW | 10 | 87 | 87 day(s) remain (expires Mar 27 23:42:09 2027 GMT). | Let's Encrypt | 0x80fdf235056768ad0099ce598c1298c085531f57f6518128b24aed20e0ac9afa |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4280 | expired | COMODO CA Limited | 0x8095b4966a75770b806002c23d61233548fe44bbfbde283bee03392a729ff997 |
| google.com | OK | LOW | 10 | 53 | 53 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0xa8e4a88fe2d5950a41994c9bf8db23224bf8a75597c9b815ba945e84d2c3325d |
| cloudflare.com | OK | LOW | 10 | 33 | 33 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x72a9ae2f77402e0b1f57f0eb037136ec58165ff2e87cc126c87b4d88cb58e6bf |
| microsoft.com | OK | LOW | 10 | 76 | 76 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0xf2c46878188a187a07f117db63bbff844ad81bec60d057d30447fa76bb4395bc |
| amazon.com | OK | LOW | 10 | 96 | 96 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0xed43e79d83191314cb41ff6da6c56dc31c077b671957d5ac6bd6129f8b6744eb |
| binance.com | OK | LOW | 10 | 158 | 158 day(s) remain (expires Jun  6 23:59:59 2027 GMT). | DigiCert, Inc. | 0xca94d3b6ba0e39af90561c1db1b42e60d712bc8fe5972a6a90adfed5a1dcd60b |
| ethereum.org | OK | LOW | 10 | 55 | 55 day(s) remain (expires Feb 24 06:52:58 2027 GMT). | Google Trust Services | 0xc7c87f3ed5cc27476b6227990f6cf265de2546cfe6a5587042191387c762bf2f |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
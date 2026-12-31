# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-31T19:35:58.607Z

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
| github.com | OK | LOW | 10 | 86 | 86 day(s) remain (expires Mar 27 23:42:09 2027 GMT). | Let's Encrypt | 0x68ef1b94773f2dc8822e891d9f5a5831b52bb83506c4fd7c80edafda4d2f9b45 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4281 | expired | COMODO CA Limited | 0x2608052931e3a7a09f24b92c6488485a27567b6fe09a918e5abfdd103c3e5356 |
| google.com | OK | LOW | 10 | 52 | 52 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0x9f3a3ab6701b12cdeb2083f4e391b80c2cc6328eb47d489c38d9225f983dc693 |
| cloudflare.com | OK | LOW | 10 | 32 | 32 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0xd41551aed808feaf6c789efdba205b56f95a529c30c28acda9e1e1cc0ba43072 |
| microsoft.com | OK | LOW | 10 | 75 | 75 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x4de55781e14e026a9eb31be25a7f65e575e312a8e4500fa4c2e18a1100a9a1c5 |
| amazon.com | OK | LOW | 10 | 95 | 95 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x3f38c66431a7abeb7f8b96264a2d0ebc3e0f253d15c6ed6175655d9ea371c72d |
| binance.com | OK | LOW | 10 | 157 | 157 day(s) remain (expires Jun  6 23:59:59 2027 GMT). | DigiCert, Inc. | 0x79020180f1fd87673adfcd4cfbd97e3a7cc9decff22ef2c28edd6c18843c4ac9 |
| ethereum.org | OK | LOW | 10 | 54 | 54 day(s) remain (expires Feb 24 06:52:58 2027 GMT). | Google Trust Services | 0x7a95b5aba8321661f8e3972f99000e18764b50c32fa63d5edfa6a0cd5f795f89 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
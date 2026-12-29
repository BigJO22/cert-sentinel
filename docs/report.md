# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-29T19:42:05.715Z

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
| github.com | OK | LOW | 10 | 88 | 88 day(s) remain (expires Mar 27 23:42:09 2027 GMT). | Let's Encrypt | 0x3ba5af195496c80cbaa2f8a06808cd452a532d51ee76b52931aa5f5dc4e0a544 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4279 | expired | COMODO CA Limited | 0x7195efa1ed7234bac769be6aa4d9ee26431c43b61eeaaea6b67196a411a25668 |
| google.com | OK | LOW | 10 | 54 | 54 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0xc0e5226838109f349ef4c0950ad9a76b25d8a7d02728907b73dfc72a27d58297 |
| cloudflare.com | OK | LOW | 10 | 34 | 34 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x51edd5b0bb8b94e81c29f8a606e40bf58fce7e6c7248ae02bcc27e75afd97c0b |
| microsoft.com | OK | LOW | 10 | 77 | 77 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0xf54bd0f3a61100e672498c1b94ff7492b96ea286e5446285b1d3badd99c8e1f1 |
| amazon.com | OK | LOW | 10 | 97 | 97 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x23423090c2cee663a570183b40084ae1eca55f637418e79b86a113e9a888a06d |
| binance.com | OK | LOW | 10 | 159 | 159 day(s) remain (expires Jun  6 23:59:59 2027 GMT). | DigiCert, Inc. | 0x0af5b1f214e8c902bd88c1a4a53555a43093cd1bf50da70b8ff43598f0b14f93 |
| ethereum.org | OK | LOW | 10 | 56 | 56 day(s) remain (expires Feb 24 06:52:58 2027 GMT). | Google Trust Services | 0x54fb7634d25a679f44886b55d80e51fdc135e700ddaf2f72b5b66c896a1c009a |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
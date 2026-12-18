# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-18T04:10:56.542Z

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
| github.com | OK | LOW | 10 | 40 | 40 day(s) remain (expires Jan 27 23:59:59 2027 GMT). | Sectigo Limited | 0x74b94ceff0c78c7e01354d127a79aef5df72bc40ec91d039937a11086cb25f18 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | unreachable |  | 0x25ee69855eb4dca746bd3dbc4ed97ea78df6567c351d66163b41ba2994b77418 |
| google.com | OK | LOW | 10 | 66 | 66 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0x1223e714eaf33df5fa0e7d50d2f0931895569cc6bf9fbb5901c91ecd3302a9d3 |
| cloudflare.com | OK | LOW | 10 | 45 | 45 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0xdd8e23b98c996ccafb942848897e39f1c3c4d9a1d4483af745b7c0c62ab45708 |
| microsoft.com | OK | LOW | 10 | 89 | 89 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x908a1df3581c8166009fad9ad06c3d1f9614c8d26601015c985a402c975755e9 |
| amazon.com | OK | LOW | 10 | 108 | 108 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x4b8e3c0889ba466895a90b8ae91ae67b44ddaffec5a542748c58dbf5d3622ec6 |
| binance.com | OK | MEDIUM | 50 | 22 | 22 day(s) remain (expires Jan  9 23:59:59 2027 GMT). | DigiCert Inc | 0xdbcd0a7e13b2a462aa94ae93954fd12c9b9c16f75bd162a33e9525454dddd8b8 |
| ethereum.org | OK | LOW | 10 | 39 | 39 day(s) remain (expires Jan 26 08:37:14 2027 GMT). | Google Trust Services | 0xbcdb7319fab034748055c2806bd5e90e92060279195dac6b6f95c39045e95f15 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
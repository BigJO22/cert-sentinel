# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-30T05:12:23.891Z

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
| github.com | OK | LOW | 10 | 87 | 87 day(s) remain (expires Mar 27 23:42:09 2027 GMT). | Let's Encrypt | 0x84dd7decb2641ba7695d449c5f23944962eb04b4d9a04d040d37a3f297b584f9 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4280 | expired | COMODO CA Limited | 0xd37b8992fa15e7e058f060a99522c6a9e9d0d8e222cd0e7e3b794514bf0ffe9b |
| google.com | OK | LOW | 10 | 54 | 54 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0x59c2100aa3ea44400b877e6bc32374ed1ef8b9cf48b52686270d1f64fca1949a |
| cloudflare.com | OK | LOW | 10 | 33 | 33 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0xf036fe87f92a1ab91624e946e1e2154c45433a7eba0da9641021b5aa4a49fc62 |
| microsoft.com | OK | LOW | 10 | 77 | 77 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x8bfc5d6bbcba1215368493fd526fa1384a799fc698afd045dd3c2a59feb918c6 |
| amazon.com | OK | LOW | 10 | 96 | 96 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x9146030c204383f9a01b4c33674f1f9b576a98d13038eb2c143766fa9d90d363 |
| binance.com | OK | LOW | 10 | 158 | 158 day(s) remain (expires Jun  6 23:59:59 2027 GMT). | DigiCert, Inc. | 0xdaa19eb625fa4281b9b224f823702fe36862e61f61752b79e1b4404dd8ff098a |
| ethereum.org | OK | LOW | 10 | 56 | 56 day(s) remain (expires Feb 24 06:52:58 2027 GMT). | Google Trust Services | 0x4d226eab8a4fac471c504d1eb39665696d537c0865aed73ddfa250b5be44cc1d |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
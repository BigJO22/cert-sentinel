# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-15T09:35:52.833Z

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
| github.com | OK | LOW | 10 | 43 | 43 day(s) remain (expires Jan 27 23:59:59 2027 GMT). | Sectigo Limited | 0x9e9eb61acc6eb287413b507972a87a1ce466c6f382e85e0ddefa2eb37d272486 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4265 | expired | COMODO CA Limited | 0xa82cb205938ad140c469a2650e482894c2a51ddce359db6ae8d7092ace4e3f0f |
| google.com | OK | LOW | 10 | 68 | 68 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0x425384558bd7b443fbb85e2ca7747aaf11a1cc8529d22c29f58864a87c365807 |
| cloudflare.com | OK | LOW | 10 | 48 | 48 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x319abb157b1fa41886adc3013d86493ce6215d3aa545b91365f5550b2c8e0a3d |
| microsoft.com | OK | LOW | 10 | 92 | 92 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x11a65265854aeac3f2f827cccad3732b14df6457be4099967cc9519495dbb80b |
| amazon.com | OK | LOW | 10 | 111 | 111 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x27021a600a8de10c8024df0b9b91e5828e77843e8fc8f370e6f9d7e201dc21c6 |
| binance.com | OK | MEDIUM | 50 | 25 | 25 day(s) remain (expires Jan  9 23:59:59 2027 GMT). | DigiCert Inc | 0xfd7927751f57acdbe2ad18b80a3350828c4a25b59d057f657cc2acd8c646c10b |
| ethereum.org | OK | LOW | 10 | 41 | 41 day(s) remain (expires Jan 26 08:37:14 2027 GMT). | Google Trust Services | 0xae149660d3e01eff3ba6ecd8a084bc82b291028a8ecbb69c0db60fdce56c90c2 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
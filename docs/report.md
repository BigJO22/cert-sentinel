# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2027-01-01T05:39:51.119Z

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
| github.com | OK | LOW | 10 | 85 | 85 day(s) remain (expires Mar 27 23:42:09 2027 GMT). | Let's Encrypt | 0xf2f0c35810230dc7dab8649e16742f41eed039354635d7d568e27b65148f4078 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | unreachable |  | 0x1be4104898a33e8a251ae12be099e337b2c32a6f97813656f6ab0906c39d4860 |
| google.com | OK | LOW | 10 | 52 | 52 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0xfc0cffd881b6d97813d37c8b9ae38d3ab781117500342c51f2e7a154ef861ee7 |
| cloudflare.com | OK | LOW | 10 | 31 | 31 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x1f3f8aa13a381dd2be38e47d94ee4ae53afa4fb1a62d2a46b7861a5c4cdcf9e7 |
| microsoft.com | OK | LOW | 10 | 75 | 75 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x6bd26f97012853d77aa80c9297ae749a71ac312c4af0aade8766cb7984adc888 |
| amazon.com | OK | LOW | 10 | 94 | 94 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x9e790c9e601295e7e08b32af75bc7e86b434f7e2ff7e9f1a8d6adae368535bb1 |
| binance.com | OK | LOW | 10 | 156 | 156 day(s) remain (expires Jun  6 23:59:59 2027 GMT). | DigiCert, Inc. | 0x262c5ddcd9ce9236a3e101512e5d136db08dec2dd8edfdc3bba41c4b56d012e7 |
| ethereum.org | OK | LOW | 10 | 54 | 54 day(s) remain (expires Feb 24 06:52:58 2027 GMT). | Google Trust Services | 0xdd4df9cc7f935f743b47e1bb1e45ddd4df853f7996493e14b6d028133fa3fbc4 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
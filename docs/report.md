# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-31T05:15:47.421Z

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
| github.com | OK | LOW | 10 | 86 | 86 day(s) remain (expires Mar 27 23:42:09 2027 GMT). | Let's Encrypt | 0xed16b1450bf826b0861a4b09bf708a4c69df0c04653fd2f0d3a9b81101369382 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4281 | expired | COMODO CA Limited | 0x558107c4f7c5647e727af46abb58d429ebacbdc58e53326af4dc4f55af8c116c |
| google.com | OK | LOW | 10 | 53 | 53 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0x9add99d3f3c391de5e4a0159e337579b88688d0e0be6aad0211e9c31c380f223 |
| cloudflare.com | OK | LOW | 10 | 32 | 32 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0x8a3df707ad74db184985be5d487a7c2ce6aaf6b71a84e98fe59537ced7bfbffc |
| microsoft.com | OK | LOW | 10 | 76 | 76 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0xb4253089f046856959983b42b4d9ad0e10623eea3fa83b3ab401a68b3f12c40b |
| amazon.com | OK | LOW | 10 | 95 | 95 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x92abbc5945e8de062b276e535316cf4d0e93d3e8827748043260660b5a31b37f |
| binance.com | OK | LOW | 10 | 157 | 157 day(s) remain (expires Jun  6 23:59:59 2027 GMT). | DigiCert, Inc. | 0x73d0f463fdb94501a2443c85be24dfe0d47d287e3f35f2ecdce8aeaf5b77eae7 |
| ethereum.org | OK | LOW | 10 | 55 | 55 day(s) remain (expires Feb 24 06:52:58 2027 GMT). | Google Trust Services | 0x41dea01be5f9a479b33b04899af947890ab1fb9eaa2a721079d91bbba4751aef |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2027-01-01T19:31:24.977Z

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
| github.com | OK | LOW | 10 | 85 | 85 day(s) remain (expires 2027-03-27T23:42:09.000Z). | C=US, O=Let's Encrypt, CN=YE2 | 0xd22c64e3f3486fd11ff660d54a1c9673ab62b846a3ba5d0b13722c0fbc9a895f |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4282 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0xc77cc2e0f347d9f52b64e5bdca6fab5a7912ed752638ec64db0b3b5c31b2c2b2 |
| google.com | OK | LOW | 10 | 51 | 51 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0x191968daf42d321e4ca8d1977835495cbd20841e440b31d02e8beca399fe200c |
| cloudflare.com | OK | LOW | 10 | 31 | 31 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x9ee859d94d3141a5a6e6e5cc5bd96e51822440ca3c383f5bbc78bf718f1ab751 |
| microsoft.com | OK | LOW | 10 | 74 | 74 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x8fed45cdfd1c3dec326da3f5c1eaa9bc8b7b74e5df903b14dd352bd3d5036e98 |
| amazon.com | OK | LOW | 10 | 94 | 94 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x4ff5ea1ef1f6658e6f67b77c12555d32bdf47470b97e3fc4c8d4aa3de8c6b4ac |
| binance.com | OK | LOW | 10 | 156 | 156 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0xdcd9e4ce3a7bd8ebe522c8b6564d191b8be6d4aa97113ac73fbeb273767194d5 |
| ethereum.org | OK | LOW | 10 | 53 | 53 day(s) remain (expires 2027-02-24T06:52:58.000Z). | C=US, O=Google Trust Services, CN=WE6 | 0x17dab2359e95450a5305d5d778b30191f37106e695829f393cccda3cf21d5f71 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
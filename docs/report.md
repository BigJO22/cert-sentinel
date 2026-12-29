# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-29T06:06:52.272Z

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
| github.com | OK | LOW | 10 | 88 | 88 day(s) remain (expires 2027-03-27T23:42:09.000Z). | C=US, O=Let's Encrypt, CN=YE2 | 0xc0d8662589ec1cffce2bd24160fb2f809f64a5992df2ca1182ec1285c32f5fe7 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4279 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0xe8c94c05f7a3883477d944b044a3a99e3716c795117e6eb8c9e438b868537642 |
| google.com | OK | LOW | 10 | 55 | 55 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0xb83c71ebf263cb66e9a7024fc3b709dc058e4880a8ed5e0f82e84b1eabad5f09 |
| cloudflare.com | OK | LOW | 10 | 34 | 34 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x3d72efd40d7b371dcdb5fd3fe94467630aa628b8363e2f85513366ff3f33e541 |
| microsoft.com | OK | LOW | 10 | 78 | 78 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x7818b0d301fd621598c4af487a287c1665a5068e24a452b86ac12dae6b7981bd |
| amazon.com | OK | LOW | 10 | 97 | 97 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x89538aa198eaad764a487d33c5f174112027df0de6bc8922818f9395b85e8a11 |
| binance.com | OK | LOW | 10 | 159 | 159 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0xda151174c0f9b5da3c3f0ba420fe55918d5882e9f575d9d14db071e8e3e70ffb |
| ethereum.org | OK | LOW | 10 | 57 | 57 day(s) remain (expires 2027-02-24T06:52:58.000Z). | C=US, O=Google Trust Services, CN=WE6 | 0xbe7519538558021463b6e75f62cdb4d9f1ce120bb74a611cbd566503491f6a50 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
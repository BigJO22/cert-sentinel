# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-25T18:25:02.505Z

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
| github.com | OK | LOW | 10 | 33 | 33 day(s) remain (expires 2027-01-27T23:59:59.000Z). | C=GB, O=Sectigo Limited, CN=Sectigo Public Server Authentication CA DV E36 | 0x07f6c36772c5c9c48e10f78603ce81b82c3e9d5780b9473343ff88c4074bcf89 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4275 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0xe96005f5ced0b5816454a8e1d3568f767a2960aec32de05ce0c00fe5795c66b7 |
| google.com | OK | LOW | 10 | 58 | 58 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0x7650cd4e9d315e87932c589318ed42324411246d2578c6f8c97b5ead0fd8a7ce |
| cloudflare.com | OK | LOW | 10 | 38 | 38 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x2fca134cf0e90fa7425e279b5a0d2df7ef55a135e3d608e1afaf0dcf3469b59e |
| microsoft.com | OK | LOW | 10 | 81 | 81 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x113952985b8cf5ed6fe2b2cc723e8e918d113b3a67575279cdeec07c048ebb2a |
| amazon.com | OK | LOW | 10 | 101 | 101 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x0ecef24dc19d45e1f14f8f1c256ccb9810f7bbcb01b19c8806e99dadd3ae0da7 |
| binance.com | OK | LOW | 10 | 163 | 163 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0x34178494a3a983f4799fab4e05397ea026b68162bac888188de4e5c2d34d1e5a |
| ethereum.org | OK | LOW | 10 | 31 | 31 day(s) remain (expires 2027-01-26T08:37:14.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x411640469b3c2f339f3f7c711c064f171250e16787528da9bfa3bd341fe4eb6c |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
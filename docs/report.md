# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-27T17:50:52.620Z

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
| github.com | OK | LOW | 10 | 31 | 31 day(s) remain (expires 2027-01-27T23:59:59.000Z). | C=GB, O=Sectigo Limited, CN=Sectigo Public Server Authentication CA DV E36 | 0x909aa53cddc089425b7bb69e1612f6e9aaa00e0aef76e6dd0c072d6a7df0726c |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4277 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0x152146ff06d12e7744939e7812e1e47aa5624add0577ecfada7af7c06c895be9 |
| google.com | OK | LOW | 10 | 56 | 56 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0xd4f69ed3262ab2ec7047f5676c9c6827db16e940242a33a19e10eb586623074a |
| cloudflare.com | OK | LOW | 10 | 36 | 36 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x341da1a6e3631b72972aeef2cff40e1e8990cb34b326e0edc9b81a3b23eebcc6 |
| microsoft.com | OK | LOW | 10 | 79 | 79 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0xd35f18530d4d062d310172aeb5c5aebfb552654d8495168f47753f6a3702005e |
| amazon.com | OK | LOW | 10 | 99 | 99 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x4a9be95624263b57b249301d12a417e5f86c65d6369d601de90d35b2789166f7 |
| binance.com | OK | LOW | 10 | 161 | 161 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0x3560104243d0217d64b6d402a6487b88629ca31477d9dba22d2f93cffdac3b90 |
| ethereum.org | OK | LOW | 10 | 58 | 58 day(s) remain (expires 2027-02-24T06:52:58.000Z). | C=US, O=Google Trust Services, CN=WE6 | 0xac6069cd56af9001bdecaa054367f6bba1019dbe8b9a66eb66191e31c980e4e7 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
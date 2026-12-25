# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-25T04:53:47.414Z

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
| github.com | OK | LOW | 10 | 33 | 33 day(s) remain (expires 2027-01-27T23:59:59.000Z). | C=GB, O=Sectigo Limited, CN=Sectigo Public Server Authentication CA DV E36 | 0xac31f24f79edaee85d5ed42d6acb3285ca9477636c3cf23639b35d0d134807ac |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4275 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0x04d634afed7741fda1c09736c2d5ed8ac105cb56a7f14a0bfa622bf3dbeed44f |
| google.com | OK | LOW | 10 | 59 | 59 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0x9f9b365b044c83b2b47feaff8e47255e0203ba81bcae02b5a55cea86260e7f7a |
| cloudflare.com | OK | LOW | 10 | 38 | 38 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0xc6862ac18a40a96f94b9a7c0c211be5890fb88a30e562da3f833fbf00367c6cc |
| microsoft.com | OK | LOW | 10 | 82 | 82 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x46e5cae461712688b3506105a69f4f2205a9e31410d3251c0d61be09fa4d10b8 |
| amazon.com | OK | LOW | 10 | 101 | 101 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0xc82012d6d3797eef43a246568a5c727f97a722301e4488b7d7288f86daffaa35 |
| binance.com | OK | LOW | 10 | 163 | 163 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0x2a1c717bbd589030be82593adf25aaa4b18bb7545773e7336d146a6770aca5f6 |
| ethereum.org | OK | LOW | 10 | 32 | 32 day(s) remain (expires 2027-01-26T08:37:14.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x97d01a4be3c3237651d7e3c80a28ebed78ff33f07893a10bd79d9418d7afd763 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
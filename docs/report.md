# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-28T22:02:19.285Z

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
| github.com | OK | LOW | 10 | 89 | 89 day(s) remain (expires 2027-03-27T23:42:09.000Z). | C=US, O=Let's Encrypt, CN=YE2 | 0xf4de813f847bd87de29017973ea77e60a70735a1f10cbaf88596310edd27525f |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4278 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0x14dffa91a9e07ad58f8f99a64063a23fbc9dad880d767936aa4ccce0a1150c7a |
| google.com | OK | LOW | 10 | 55 | 55 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0x9a76b85b44bb0eefaba02d456d40265f5f2f7da2e926f71c84e830a37934bf82 |
| cloudflare.com | OK | LOW | 10 | 35 | 35 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x5dec6b9a3a2dc41728806918452f3beda4e0d9e4c0431f3bb0bf05d935ab95a2 |
| microsoft.com | OK | LOW | 10 | 78 | 78 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x6da2ed47ab25c9a6e17f63f9a7a82de9594ef34e8ebd9755d0fa6c7c9ca1e729 |
| amazon.com | OK | LOW | 10 | 98 | 98 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x35549f981c97399abc75714254f645fdf4205be560b96e32cc732d0f1c129d14 |
| binance.com | OK | LOW | 10 | 160 | 160 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0xfe218f099ba02bff055c2c7cb13545fecbb4897850069985fee6096767dc25c6 |
| ethereum.org | OK | LOW | 10 | 57 | 57 day(s) remain (expires 2027-02-24T06:52:58.000Z). | C=US, O=Google Trust Services, CN=WE6 | 0x03ef14d7d996cec95e46e57b9b52eec7819de6d4daf3e6f91d6fbc949b1b2d27 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
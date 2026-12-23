# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-23T18:45:18.686Z

## Current scan summary

| Status | Domains |
|---|---:|
| OK | 6 |
| EXPIRING | 1 |
| INVALID | 1 |
| UNVERIFIED | 0 |

## Domain results

| Domain | Certificate status | Risk | Risk score | Days remaining | Details | Issuer | Telegraph receipt |
|---|---|---|---:|---:|---|---|---|
| github.com | OK | LOW | 10 | 35 | 35 day(s) remain (expires 2027-01-27T23:59:59.000Z). | C=GB, O=Sectigo Limited, CN=Sectigo Public Server Authentication CA DV E36 | 0xd5f2225e3178b6c0ee2b074015e8ceafc005e4c5d121f80f070c274e0b8e836f |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4273 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0xa4b41a841905f621ca42f61359acff929276d7affc6abf89ff754655688bad8a |
| google.com | OK | LOW | 10 | 60 | 60 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0xd58c67e579944791a33e177f1190846ddbbfaae12297ed67f9f5ba4a2c314cbe |
| cloudflare.com | OK | LOW | 10 | 40 | 40 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0xca2cd5eae11b63a0a9eb654a0be27f8d553f6082215b96ddba486fcb48bf64d7 |
| microsoft.com | OK | LOW | 10 | 83 | 83 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x88b914c95451d13207a12c698f8eb5cec26cda1be8052f795010cef0f0e8d8ef |
| amazon.com | OK | LOW | 10 | 103 | 103 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0xbb4d5792e61a1be269e1d6bc7a9700533e7cad64c161f5226bcc04a4edb4ad6c |
| binance.com | EXPIRING | MEDIUM | 50 | 17 | 17 day(s) remain (expires 2027-01-09T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x02bd9742a8a1c2c0a786a454184f326b1055ceb486fdeaa895315390ea197278 |
| ethereum.org | OK | LOW | 10 | 33 | 33 day(s) remain (expires 2027-01-26T08:37:14.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x799f99c5c3b3e452fd6228bb75ae251e7fb23098b18ba77c25a28b90e599f354 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-24T05:04:52.258Z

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
| github.com | OK | LOW | 10 | 34 | 34 day(s) remain (expires 2027-01-27T23:59:59.000Z). | C=GB, O=Sectigo Limited, CN=Sectigo Public Server Authentication CA DV E36 | 0x56fe3a1a7f814a6be265d68631eaf00db46eb10a5f07725934fb36bb4931385e |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4274 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0x21632ae777f84618973d85c078f09ce8cfe215d695076bf10d5a9dc49d968a94 |
| google.com | OK | LOW | 10 | 60 | 60 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0xab9f14328f7d688dfb49b5db4ede049c1981fec368d701c82438003d8c538283 |
| cloudflare.com | OK | LOW | 10 | 39 | 39 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x56f09617887fad6bbaa65aa922f2fd94e20167a77333f12d56b5218e63e87a6a |
| microsoft.com | OK | LOW | 10 | 83 | 83 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0xd773ebe7e80d78409372a830d3f11768ecbb882c87bbaebdb5adcb61a23edaab |
| amazon.com | OK | LOW | 10 | 102 | 102 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x38b49bb18120d69a68fa6b970de56429e285b0f9aad098fdec47ec7ccbb449dd |
| binance.com | EXPIRING | MEDIUM | 50 | 16 | 16 day(s) remain (expires 2027-01-09T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0xc5c193f0ef77f43287b8f5a4ea9edff4b94d446eb125f11370e2fcf7b2a665b7 |
| ethereum.org | OK | LOW | 10 | 33 | 33 day(s) remain (expires 2027-01-26T08:37:14.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x9708797699a86b2fab8924dc6b08fb40c90eaa3fbb7c74367693e3891807e786 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
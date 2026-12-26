# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-26T04:49:15.047Z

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
| github.com | OK | LOW | 10 | 32 | 32 day(s) remain (expires 2027-01-27T23:59:59.000Z). | C=GB, O=Sectigo Limited, CN=Sectigo Public Server Authentication CA DV E36 | 0x8e830ff41d2de1aa5c83a63f9b4738d3177fb119b7418ad542464e1bcd1cf14c |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4276 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0xc5a40db68c1de22c32b92ca6ed6d3f6814d23463ed5c129e0d1935223612cbca |
| google.com | OK | LOW | 10 | 58 | 58 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0x896919e9a32fa7ea4655dbb1bbb92e861e4e83cc35543ab1cc98dfb1992c7aae |
| cloudflare.com | OK | LOW | 10 | 37 | 37 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x662c2896ccc52e8cf099c6a5dd58d253d837289699751ae51be86835abc09e17 |
| microsoft.com | OK | LOW | 10 | 81 | 81 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x1f76b9f2d4f1eb62cb9688e4bf23500d8f79233ea5ade05647cefaf1ab9fa26c |
| amazon.com | OK | LOW | 10 | 100 | 100 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0xc798d9f67c1ab9673f4abdcc70f5fc15c5ace742cdf2ca1a1969bb4b3cb09a52 |
| binance.com | OK | LOW | 10 | 162 | 162 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0xbda47f3f45b04578191f794081e4a702e720c1245f2e106fc8fe9e079551a82e |
| ethereum.org | OK | LOW | 10 | 31 | 31 day(s) remain (expires 2027-01-26T08:37:14.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0x2b0b77799816598f53e1c532abc0409d3f6e8c15ee55f1cfb2cc7adc5c227bc5 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
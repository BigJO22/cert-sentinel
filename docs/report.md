# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-28T05:00:14.999Z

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
| github.com | OK | LOW | 10 | 87 | 87 day(s) remain (expires 2027-03-26T00:16:15.000Z). | C=US, O=Let's Encrypt, CN=YE2 | 0xaea0458af358dd318f692745a753891a1f99c5a1b9b587f1797d1b7ee50c2daf |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4278 | expired | C=GB, ST=Greater Manchester, L=Salford, O=COMODO CA Limited, CN=COMODO RSA Domain Validation Secure Server CA | 0xa5c7d734023868f6f3090e230d8a482e0654376e7b94ba48b65ccfc60bd71c4c |
| google.com | OK | LOW | 10 | 56 | 56 day(s) remain (expires 2027-02-22T08:34:08.000Z). | C=US, O=Google Trust Services, CN=WR2 | 0x3cd66382ed5cf5441f7727034c910dc0ed97b13567497c0cd4003cafb7f93e3f |
| cloudflare.com | OK | LOW | 10 | 35 | 35 day(s) remain (expires 2027-02-01T23:47:08.000Z). | C=US, O=Google Trust Services, CN=WE1 | 0xfb1d692f79d8a0f69a0b44f0b7622b3100c9f604d65ff04d5a7f6402d11c83bd |
| microsoft.com | OK | LOW | 10 | 79 | 79 day(s) remain (expires 2027-03-17T09:37:14.000Z). | C=US, O=Microsoft Corporation, CN=Microsoft TLS G2 RSA CA OCSP 10 | 0x4f9a8ca1c470c785e03d46a214e8d9b7f5a0c1450f2fb6331cb206f3dd8f7333 |
| amazon.com | OK | LOW | 10 | 98 | 98 day(s) remain (expires 2027-04-05T23:59:59.000Z). | C=US, O=DigiCert Inc, OU=www.digicert.com, CN=GeoTrust TLS RSA CA G1 | 0x299f89e2d1bf8ec177d3abd8fc6b08f8ea1da636f829a77aa76bc5aab305c142 |
| binance.com | OK | LOW | 10 | 160 | 160 day(s) remain (expires 2027-06-06T23:59:59.000Z). | C=US, O=DigiCert, Inc., CN=GeoTrust G5 TLS RSA4096 SHA384 2022 CA1 | 0x6d3726af05132a34fa9e3f6a35f9c8aa20618bf5f44faffe22550982d1d0f12e |
| ethereum.org | OK | LOW | 10 | 58 | 58 day(s) remain (expires 2027-02-24T06:52:58.000Z). | C=US, O=Google Trust Services, CN=WE6 | 0xb83f6cfda8b48c1606bf38b5b0c9de0b6c6160193c95cc1908fe09b5b8bc7381 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
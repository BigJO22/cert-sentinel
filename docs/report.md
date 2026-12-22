# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-22T18:50:52.727Z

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
| github.com | OK | LOW | 10 | 36 | 36 day(s) remain (expires Jan 27 23:59:59 2027 GMT). | Sectigo Limited | 0x09b764c66ab98927c921f565dbd5440d02e5174cd3b116cbb618a44e8e305c7d |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4272 | expired | COMODO CA Limited | 0x150060b9d7c521d5d01fd8b80023930da2357770c26686319e94fea70f9d4c53 |
| google.com | OK | LOW | 10 | 61 | 61 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0x28a7628a63395d1970463b6cca238befed381306a500363f9e6a0d1d62a1c9a8 |
| cloudflare.com | OK | LOW | 10 | 41 | 41 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0xb3dfc574776d22e9ed70862d7417d0625f85525240af6f2834dbf06fb3a6ca95 |
| microsoft.com | OK | LOW | 10 | 84 | 84 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0x9630da59829d97a8eaa0bdf4882768fe69b339a1638d0a5a19b1e35b7f082dd9 |
| amazon.com | OK | LOW | 10 | 104 | 104 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0xc830570632836bde628191534c7721ed5518cc6e76f6d9b7da0b0f2c52117cc8 |
| binance.com | EXPIRING | MEDIUM | 50 | 18 | 18 day(s) remain (expires Jan  9 23:59:59 2027 GMT). | DigiCert Inc | 0x8ee6c813599e5b5bd4a77616f294ac49ebf41147f6523f4732b236f42caf2caa |
| ethereum.org | OK | LOW | 10 | 34 | 34 day(s) remain (expires Jan 26 08:37:14 2027 GMT). | Google Trust Services | 0x60b2d6c1d77590c947eb1e72e6b4f44f2161b09c8789db97a304d0de40e9cc13 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
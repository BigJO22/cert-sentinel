# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-23T04:58:57.145Z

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
| github.com | OK | LOW | 10 | 35 | 35 day(s) remain (expires Jan 27 23:59:59 2027 GMT). | Sectigo Limited | 0xa35dee83d24eb11de79e5d100080477c8ee03f58987d376df234073ba66ccaf8 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4273 | expired | COMODO CA Limited | 0x6728eefb20e6b345e4b7ecfec2d1987f0befefa4adf15280f6fdef608ba607d8 |
| google.com | OK | LOW | 10 | 61 | 61 day(s) remain (expires Feb 22 08:34:08 2027 GMT). | Google Trust Services | 0xc25c3521901cc50c96fbf4ff18a1c03cfa04b5a0fb78d7596c6f70acb4cd00d1 |
| cloudflare.com | OK | LOW | 10 | 40 | 40 day(s) remain (expires Feb  1 23:47:08 2027 GMT). | Google Trust Services | 0xa19cd19c1d5141bcfe1f886999e9d0eb1ca3ad4a8d5bfed7c544802662f52602 |
| microsoft.com | OK | LOW | 10 | 84 | 84 day(s) remain (expires Mar 17 09:37:14 2027 GMT). | Microsoft Corporation | 0xe09b7b82a880dd9f1842608e33d6b239629817ff7cc176dca3ec24323a421c02 |
| amazon.com | OK | LOW | 10 | 103 | 103 day(s) remain (expires Apr  5 23:59:59 2027 GMT). | DigiCert Inc | 0x5c10d22c2d7e3b043abef1a6f8afc3b612f97c4a89ed3f64922c020f1f8cbd94 |
| binance.com | EXPIRING | MEDIUM | 50 | 17 | 17 day(s) remain (expires Jan  9 23:59:59 2027 GMT). | DigiCert Inc | 0xca499ae687db9e655682ec759cd92aa561eb5012a55cb0d12a795596319bf494 |
| ethereum.org | OK | LOW | 10 | 34 | 34 day(s) remain (expires Jan 26 08:37:14 2027 GMT). | Google Trust Services | 0x1a2d82191176077c3da7d6a01133dd9b336fb216873c4445a003ba2b2904907f |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
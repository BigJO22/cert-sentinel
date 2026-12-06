# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-06T06:04:42.580Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xc19637b33df8ac90a5739ccc0f4b8ff6f787388a51b39b58c4afc74282ba7f75 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xfce26796e1765837002bf338495fc712d3d538baea3c03ac1eac2ac3a862d94d |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xefe0c73f86c8f27409b71956060556f9c59eb625d13e12705aa59d56585d7342 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x45773582dae49d2e9248a5be4203977bda7c5e7c412cecaffb10a86e95eec0c7 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8a9e09259c2db80361b32e903e8b3d8db7c4756fa83bbb516ec04d87086cfea0 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xbb00a43c4d57fcc976798d7729c9a46b50180bd7e3e31bd965533b8b02131fad |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa0b23c659b2735a0d297d2a07a7bd333580c7e575ba01a34ee4283dae6302a23 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x68db9db19bab5eb067e25b1d94b5578b0e5b231eef6915d2f6aa0a6418ed7c99 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
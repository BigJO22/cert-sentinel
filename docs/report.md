# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-02T17:15:58.910Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7c66bd544739d6449d12989d5f1a62a02616d9d33f68a4634cb90f6618c2f229 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xa8f6538462dcd1f44d2763477418fdfaa9aaa29fe7a7c193e79a251495a2dbc3 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe7b62ceaefca6bf9b43bf721489a14e0e3bcd3ffca523bd9dec14e96096edc5e |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xd75f925e34550f0cfa60a9b09f67b5c52f6b42d2f7fb07febe25f34679aa6741 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb646944b89e507bc1906279d29a7d71d7382751cbb942e3ab3620a2e5fdefbe3 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xbdcc9b8b25140216cfeea0cb44341f3f719a2ddfa62865b24aa5a2f1b9630dee |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xc5530046a901e16aba4cf1079289be53f0f93fc9084dae59d525706e1d1fafdf |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x60a67445a2a30f36a69c70571bc052bba2a625c7c8dbef2c256f6231d407e6e7 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
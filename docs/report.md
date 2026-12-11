# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-11T05:26:47.536Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x4ca9a33bcb486e66bf707c7f99aba497fe01f10b850dbbb7ff5417cec0c30964 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xde5cc08fd8e8b444e47a78054c467b5fe53ed9464eca5577c7ab2fea0cba1f15 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xac0d34e78cd3a647f5b0349a60ca5acd1dfb3ef30305200624997f988c7740ce |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3d2cce4a869b4516af7274bee4b160ea4b95e4f7da37f3a125acdf29c1e037d1 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x1ae3713424a42f1d9d4891251f263d0853ad602b3c09b2eea2a37f2697932533 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x0512e12a093c4a0965c9ac519208c1ce70c0c904a15ba5addded172711115329 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x003793e3ef322b5f8e6798989b44cc7aa65fd0c5f355a30154885827b733dc97 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x101913f9ef5a719349e736163567dfe90a3b555d4aa358f75a9cf81b9b0b2cee |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
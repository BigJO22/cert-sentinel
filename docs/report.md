# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-02T20:24:17.170Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5f3c8c382bc4dc7c0b5fb60e54701a2083d72171e20a86162a3e79d24ee046d6 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xbe01c3f443945a2f95dacfb2955cc7b2e65d190674366d3ad19d8b1f294703de |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x930bc754c2286ab66b25fcb3cd3c553a7fe81d4eed283fa5e43ec9c9e2875a61 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x88723dacb604a188ded479ab85a7047a52847c650bd70eb544cb6ada2d156417 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7be931e18231591f5f1c1642e98f02cd0379daa3c25e809fe7d2bd8036e214ef |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x7bad21ea7a16f69580b3c392565dbdc6f6d6757fb42c82a841ba17f814c28853 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xd3090650034dc35bb17331fc0563d7475539c3131cc1f38367dd0ae34b3ea5df |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3c60d6c18e36e1da254c0788d19e0fb6b03abfc88d1073dd5447c1c53d2e9fe7 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
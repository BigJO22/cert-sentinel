# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-06T19:57:15.015Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x14972da6717d0edcd0d376d832927006245627a4b256bf4182fc41b9af8a4fd3 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x9468e92c42306ef925c1f04051b5bef85ad140a2f4ac9936b5114c9761dbacfd |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xbd15355dd437c4ec8928790980492c7107feb82c5e3efa16bd7af1f245fe6bb0 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xdb3c1f258a425b6b33d5a59b165030ca3fb6a96b50037817201e503d4e800f61 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x692555f67a6643e3fed1353d29d40e16f4665730a064fa5e029059ee00b4053a |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xebe0f6ed5340d2dd776f5051e8b962e9824aedafcb13422779de2f8befab34ee |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x387e9611994bdd81cf67934f38f27216ee287d301978bcc9b80445e38ebe8974 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x03d7c8a90ad69d6d63cc535aabb76978644e454ada8d2d67634dec46d2c9c747 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
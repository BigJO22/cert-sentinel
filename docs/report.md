# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-17T04:51:54.140Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5c778a8f14f9fb71f50869b8346c9da5ab9b5f6d4e0571708f63a015a9000c8f |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x01c7e26754d0705ec2f4b50cd3e7732d814c255703801b89c8618b9134593d13 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x34a21db4af4f7ded4a0b3900aeb1b490b75b722bef83123cb6c660fa7a989162 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe92ff635e4ff8a42646c5a673aa04df6e29ab1e721e9342673ede426882abf23 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xbf73c840bec22713b6dfaa304103c53a32d0f8674b38530f18ba66bee52440af |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xbc37dc5279bbc4b1086ac1d384693b2a9e813938674a8f3b77dc7f34d48aa8d2 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xc3db6849bd8b1b651fbb146fecd778afc8fcfadc5f127a5b46f460bfe5d0506b |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x582091fbc310a8758bc0c3ebaa1b6c053eb9e74fd1285b52810d195cf9b04842 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
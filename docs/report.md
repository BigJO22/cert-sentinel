# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-07T06:34:27.677Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x42417ba43d4373a643b921c89d2b33869f6547f0449f70fa7eb9680392d600ee |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xf2b05f11a62d4ac5039ffb20a4064f98fd2824ce9289162eaa037aea214554c2 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x9bb940f9aa3b6b19e030a83366c1aae508066b27ee1d5a65585b679833fba346 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3d8234e9b0bb048744846e96b331d195041af2bd6f9a3ec96203bf5ee436b0b2 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x0114dd836623ece6bdc4f5a79b0ffa8bfbc667d0d3e8abdd0b43c69f2efb4d4c |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x03fbf7bc7076132b5fd6cc1af80b57ca081242f84461550720e8f85f76e331bd |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x01f97d1ffd3cb56303898507f7e8d02357b8a9e4569740ae1b90e7ddcd137591 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xf4500533363ee3c8dbf1134bacea88be8073939b9247fb568b208b54b4205b1d |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
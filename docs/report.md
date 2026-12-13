# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-13T04:00:24.204Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb11051c85cc0b043c2a837fd08802720b6b929adc4111dd352d7833e16323df2 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0x6a9c448345d84459da6650380a818ddca03c091d4bc6546880a3d4090d9fdb1d |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb0aed790da7264c6493827738467a22d81fff859cc9a6c35fb02a72db57b64cb |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xf62663f02a19f863780883b0fe8bff097bd13c28a5abcddeb34d937bdce71981 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xdc309aab6a7a3bcd5d7c4332bd3af04c854591d72631f9bc4cb91657d04aad8a |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xaaf63f30314d1f794d76e5b516846b90b3c803d6d3d7cc18357c12541603d8f9 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x2550b40522dc112a5e5429894136fea27c31efbb98c7d484de6c3c3de6a76605 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x69346ca8987997eaf8ead022f3af9a51f770ba968b2db1db481ec00d82721b42 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
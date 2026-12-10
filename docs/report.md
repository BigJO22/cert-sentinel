# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-10T02:31:57.353Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xed25fc1607bdca456d52cfed5c3169177530fb9106315593d097f1c5761cc127 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xdd228c0ccd86b1c0f9679947b6b0ab11c7fb187ba3a508abf9b35a82c8f29165 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x9734a229f9a17a7e8d05655bc468a3a48634676db7e0b2587e8b3c2cbc9a5b91 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb0a5e5624281b61ee7665ec650df8e377725f48988c416948e7dc52c0a635c40 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3814e8ee832179fb4508794730615bdfd98afe8a3d3d8caa0b1e356a00c19aa2 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xcd8fb2f63555fdb739a64c0b30b7d2d93be6779a960db378b26d66d139418b17 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x5778324dde82cc4f6cb872f26c570c52f303425d92492142b2229ed94a5ad769 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x8d5c05f14a090369cd5fbbcbac7343072d9890a25793f9ec3a9a917bfffd0e88 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
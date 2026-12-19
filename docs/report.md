# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-19T16:38:19.282Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x3ed9192f64aa34847045a6a7f0a4023aa2511e6bb13f6b4844c680ef910d22ef |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xb54f269583c599f94499deac6eaa865a3dad468d121497bdca1335f6ce1d9b71 |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x48ab38998ccdb7f69d7964b90aca5811c1820456742a134dd0b7e6c3e3b25e4a |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xea09e8fa4658101b861e2845fd5167c4741686e69960f8a56ecef39938021f08 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x42c85363c3324fb2556ad97a839936d612c2a5d39b974f4af198e6345a04069a |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xecb66365c0cc40aa7ff0f98fde6a6e0db20ea8f1d78365dd783b5145542f0594 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x27b52d221e6c7bab36d623c7c8624b9f4764409635eaba30bf510cd990b06b4f |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xd2277e5c10007c5cf7df15786f1640d530b3fa2f3b4fc573d497ef0c3ca54791 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
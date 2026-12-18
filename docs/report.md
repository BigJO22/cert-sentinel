# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-18T17:28:44.652Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x0eb33a9db67ef547cda962b26ef3e47b5b3c2e03aadc97aae1aa13b3ae3a85c4 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xdd42073985c7f71050531431746372df44e52a50f7c7f5d53f4d4903b34149eb |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x4172c1fcf86c4051561c4374587c52b82bafafac90f9f953926e354a740a445f |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xfbcd69a2b31fd0605b676a81180b0b49056eb45b390ce4d27e2f1a475f034a66 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xa91b090eb458597e9563c043c05bb6b3b92f1a3d3ad019499af1db578683fd68 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x66b02f3a680d73f7d4f33686f6fd22a206112a5f2457998fd91db57066a34fc6 |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x098d51bf88b3f85f84c4e8ed35398d1c3f2fca59d0e51b305f4ed4d3ca1d52e1 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x03912eb6c019521b530f654b345b1c657ca77e7f892d08dd6fdcf58c43bd8125 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
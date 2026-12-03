# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-03T23:59:38.587Z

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
| github.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x202fbaf94ee426f55b88e55775eb93522537c178b78afbd099fc806b8b28ab48 |
| expired.badssl.com | INVALID | CRITICAL | 100 | N/A | not valid |  | 0xc8f1a7e728987dbc0d29d8ee4e7720d631dcab5a91fbea3572ed16edd331abbb |
| google.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xbd6e19f1780f601e29b5482889388feec07f70933e4ec72ca82c924d938daae7 |
| cloudflare.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xf83819b5db29db22753fc5da6a896673e800c17c8e5660080b8470ca7d252549 |
| microsoft.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0x83af6c1f897428c9d82262660e6ddb638a54f1735ac9b59ed3b7007f92e34098 |
| amazon.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xe6ab3d4636574fe2f022d18232ed1d26c8d017f2ff681e3bb17dfd690097e87a |
| binance.com | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xfd15a36a9a4810b16ad364e7d84f2f328e5eed7410c6a78567390fbfb65bdf75 |
| ethereum.org | OK | UNKNOWN | N/A | N/A | Verifier reports certificate valid; expiry date was not supplied. |  | 0xb793e91755e67ce294ff6e47bef025be6dc89d55aefddd0114926d4ec36d39a8 |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
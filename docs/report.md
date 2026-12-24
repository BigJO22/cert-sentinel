# Cert Sentinel - Infrastructure Certificate Intelligence

Generated: 2026-12-24T18:23:38.981Z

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
| github.com | OK | LOW | 10 | 33 | 33 day(s) remain (expires 2027-01-27). | Sectigo Limited | 0xe6787114a97f47500316ee42f1156d4e5b624e8795d776614ad1d4e524459577 |
| expired.badssl.com | INVALID | CRITICAL | 100 | -4275 | expired | COMODO CA Limited | 0x6f534823de2ee92b4980a36daa555a599302c787d026d888563269bd572cdccf |
| google.com | OK | LOW | 10 | 59 | 59 day(s) remain (expires 2027-02-22). | Google Trust Services | 0x2d79ac7cefa87dfcbdb9ad495143190e9c842f4f559f0a97a82b550bd407443f |
| cloudflare.com | OK | LOW | 10 | 38 | 38 day(s) remain (expires 2027-02-01). | Google Trust Services | 0x3c694d962c14343740bc4cc5c86d8cdc18fd47c23ea3914730c0d5d85935d747 |
| microsoft.com | OK | LOW | 10 | 82 | 82 day(s) remain (expires 2027-03-17). | Microsoft Corporation | 0x069371b9a0b79f8e9eda65584e5e72712c387a179e30e8c5a62afbd73ec73cc1 |
| amazon.com | OK | LOW | 10 | 101 | 101 day(s) remain (expires 2027-04-05). | DigiCert Inc | 0x23157b51a8268000feba054b6f60d159c0dc4b3f70a8b0097f5e16207f64bd0b |
| binance.com | OK | LOW | 10 | 163 | 163 day(s) remain (expires 2027-06-06). | DigiCert, Inc. | 0x68e286ba154873011463b860e34ccf939cb32a4bea1f832d487de58fd33c2c89 |
| ethereum.org | OK | LOW | 10 | 32 | 32 day(s) remain (expires 2027-01-26). | Google Trust Services | 0xfd4ed0e4912d83daf5906395a85240f686973f88fbfcbf00c4c4f5adc126bf5d |

## Integration outputs

- Historical records: data/certificate-history.json
- Statseeker JSON export: reports/statseeker-metrics.json
- Statseeker CSV export: reports/statseeker-metrics.csv

Risk scores are Cert Sentinel heuristics, not official Statseeker scores.
UNKNOWN means insufficient verification data, not zero risk.
Receipt hashes are included only when returned by Telegraph.
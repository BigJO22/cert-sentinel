# Statseeker integration: current implementation and deployment path

## What Cert Sentinel provides now

After each scan, Cert Sentinel exports the latest per-domain certificate state to:

- `reports/statseeker-metrics.json`
- `reports/statseeker-metrics.csv`

The exported fields include domain, certificate status, valid flag, days remaining, Cert Sentinel risk score/level, expiry timestamp, last-check timestamp, issuer, and verification source. These are integration-ready data files for a middleware/custom collector and for review during a Statseeker integration project.

## Important: export is not native ingestion

This repository does **not** claim to write arbitrary metrics directly into a Statseeker server. Statseeker's documented REST API exposes resources for configuration and time-series data, but the exact resources available vary by deployment and installed Custom Data Type (CDT) packages. Statseeker documents CDTs as packages that extend the data its polling process can collect; customers can request a CDT package from Statseeker.

A production-native integration therefore needs a Statseeker instance/version and a supported ingestion design, likely a deployment-specific CDT or an approved integration service. Do not configure a guessed REST endpoint or claim that CSV upload creates time-series metrics.

## Recommended production path

1. Run Cert Sentinel on a host that can reach the domains and the Telegraph gateway.
2. Deliver the JSON/CSV export to a controlled integration host or agreed file-transfer location.
3. Work with the Statseeker administrator/Statseeker support to select or develop a supported CDT/collector for these certificate metrics.
4. Map the exported fields to the data model and polling/reporting requirements agreed for that Statseeker deployment.
5. Validate the data in a real Statseeker instance and capture evidence (version, collector/CDT, sample domain, timestamps, and dashboard/report).

## Metric semantics

- `certificate_valid`: 1 for `OK` or `EXPIRING`, otherwise 0. `UNVERIFIED` is not proof of invalidity; use `certificate_status` and `verification_source` to distinguish it.
- `certificate_days_remaining`: integer days where the verifier supplied a parseable expiry date; otherwise blank/null.
- `certificate_risk_score`: Cert Sentinel heuristic, 0–100, or null when not quantifiable.
- `certificate_risk_level`: LOW, MEDIUM, HIGH, CRITICAL, or UNKNOWN.
- `certificate_expiry_timestamp`: Unix timestamp in seconds, or null.

Risk thresholds are project-defined, not Statseeker defaults. The exporter contains the latest recorded result for each domain; the append-only history remains in `data/certificate-history.json`.

## Official references

- Statseeker REST API: https://docs.statseeker.com/api/restful-api-latest/
- Statseeker Custom Data Types: https://docs.statseeker.com/administration/custom-data-types/
- Anjoman Engine request contract: https://anjoman.ai/docs/using/engine-ask

# Statseeker Integration (Compatibility-First)

## Current Status

- **Implemented now:** Statseeker-oriented JSON and CSV metric exports generated from the latest Cert Sentinel scan results.
- **Not yet verified:** native ingestion into a live Statseeker instance.
- **Current live verification source:** Anjoman/Telegraph Engine API intent `SSL_VERIFICATION_CERT` (boolean `certificate_valid` only in the verified schema).

This repository intentionally does **not** claim a live Statseeker write or a deployment-specific Statseeker REST ingest endpoint that has not been tested.

## Why "Export-Only" Right Now

Statseeker's public documentation confirms:

- Statseeker exposes a RESTful API and the available resources can vary by Statseeker version.
- Custom Data Types (CDTs) let Statseeker store user-defined data, but CDTs are populated/extended via Statseeker's collection mechanisms and deployment-specific configuration.
- Practical ingestion patterns differ by deployment (for example: API-assisted custom collection, SNMP exec/local scripts, or an integration/collector service).

Because of that, hardcoding a fictional "push to Statseeker" endpoint would be misleading.

## What Cert Sentinel Exports

Generated after each scan:

- `reports/statseeker-metrics.json`
- `reports/statseeker-metrics.csv`

Each record contains the latest known state per domain (or the current scan result for domains seen in the run), including:

- `domain`
- `certificate_status`
- `certificate_valid` (`1` = valid, `0` = invalid/unverified)
- `certificate_days_remaining` (nullable; currently unavailable for `SSL_VERIFICATION_CERT` schema)
- `certificate_risk_score` (nullable)
- `certificate_risk_level`
- `certificate_expiry_timestamp` (nullable Unix seconds)
- `certificate_last_checked`
- `certificate_issuer` (currently unavailable for `SSL_VERIFICATION_CERT` schema)
- `verification_source`

## Recommended Production Integration Paths (Choose One)

### Option A (Preferred when available): Statseeker-side collector / custom collection
- A Statseeker-side script or collector reads Cert Sentinel's JSON/CSV export (or a local HTTP endpoint you expose internally).
- The collector maps fields into a CDT or custom collection entity in Statseeker.
- This keeps Statseeker-specific configuration in Statseeker, where it belongs.

### Option B: Small integration service (middleware)
- A small internal service reads `reports/statseeker-metrics.json` after each scan.
- It translates Cert Sentinel fields into the exact Statseeker API/CDT format for your deployment/version.
- Use this when your Statseeker environment has a supported write path for the target custom dataset.

### Option C: File-based handoff (manual or scheduled import process)
- Use the CSV/JSON exports as the handoff artifact for an operator-managed import/integration workflow.

## Suggested CDT / Field Mapping (Example)

> Example only. Confirm the actual CDT object/field names in the target Statseeker deployment before implementation.

| Cert Sentinel export field | Suggested Statseeker CDT field | Type | Notes |
|---|---|---|---|
| `domain` | `cert_domain` | string | Primary entity key / label |
| `certificate_status` | `cert_status` | string | `OK/EXPIRING/INVALID/UNVERIFIED` |
| `certificate_valid` | `cert_valid` | integer/boolean | `1/0` |
| `certificate_days_remaining` | `cert_days_remaining` | integer (nullable) | Null when expiry unknown |
| `certificate_risk_score` | `cert_risk_score` | integer (nullable) | Project-defined heuristic |
| `certificate_risk_level` | `cert_risk_level` | string | `LOW/MEDIUM/HIGH/CRITICAL/UNKNOWN` |
| `certificate_expiry_timestamp` | `cert_expiry_ts` | epoch seconds (nullable) | Useful for time-based alerts |
| `certificate_last_checked` | `cert_last_checked` | timestamp/string | Scan timestamp |
| `certificate_issuer` | `cert_issuer` | string | May be unavailable |
| `verification_source` | `cert_verification_source` | string | e.g. `engine-intent` |

## What Is Needed Before Native Push Integration

1. Target Statseeker version and API docs for that version.
2. Confirmation of the supported write/ingest method for custom certificate metrics in that deployment.
3. CDT schema (object name + field names/types) agreed with the Statseeker admin/team.
4. Auth method (token/user/service account) and network placement.
5. Error handling/retry/idempotency rules for re-scans.

## Evidence / References

- Statseeker API overview: https://docs.statseeker.com/api/
- Statseeker API reference (v5.6.4 example): https://docs.statseeker.com/api/v5.6.4/
- Statseeker CDTs overview: https://docs.statseeker.com/cdt/
- Statseeker REST API + CDT getting started (example): https://statseeker.freshdesk.com/support/solutions/articles/7000062397-restful-api-and-custom-data-types
- Anjoman Engine request contract: https://anjoman.ai/docs/using/engine-ask
- Anjoman API key usage (Engine ask): https://anjoman.ai/docs/using/api-keys

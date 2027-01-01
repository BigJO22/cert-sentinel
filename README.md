# Cert Sentinel

**Automated TLS certificate intelligence for monitored domains.**
Built for the **Telegraph Protocol / Anjoman Season II** hackathon.

Cert Sentinel monitors configured hostnames, verifies certificate validity through the documented Anjoman/Telegraph Engine API, classifies results, calculates project-defined risk indicators, preserves local scan history, exports Statseeker-oriented metrics, and can synchronize certificate events to a StateKeeper API for retrieval.

- GitHub repository: https://github.com/BigJO22/cert-sentinel
- Dashboard (GitHub Pages): https://bigjo22.github.io/cert-sentinel/
- StateKeeper API (deployed): https://statekeeper-walrus.onrender.com

## Problem

Expired, invalid, or unverifiable TLS certificates can break APIs and websites, trigger browser trust warnings, and create avoidable infrastructure incidents. Teams often discover these problems late because certificate checks are manual, fragmented, or lack historical context.

Cert Sentinel addresses this by turning certificate checks into repeatable, machine-readable monitoring evidence: verification result, risk classification, local history, exports, and optional StateKeeper event synchronization.

## Solution

Cert Sentinel:

- Monitors configured domains from `domains.txt` (or `src/domains.txt` fallback).
- Sends certificate verification requests to the Anjoman/Telegraph Engine API using the canonical `SSL_VERIFICATION_CERT` intent (`params.host`).
- Accepts only intent-shaped Engine responses with `result_shape="intent"`, `field_status.certificate_valid="ok"`, and a boolean `result.certificate_valid`.
- Classifies certificate status as `OK`, `INVALID`, or `UNVERIFIED` (and preserves legacy `EXPIRING` handling in history/metrics for backward compatibility).
- Calculates project-defined risk scores/levels from the verification result and available expiry data.
- Maintains local certificate history in `data/certificate-history.json` and detects status changes.
- Synchronizes certificate events to StateKeeper (`POST /api/certificates/events`) after local history is updated; pending events are retained locally for retry when StateKeeper is unavailable.
- Provides a dashboard (`docs/index.html`) backed by generated JSON (`docs/dashboard-data.json`).
- Exports latest per-domain metrics as JSON and CSV for Statseeker-oriented monitoring.

## Architecture

```text
Monitored Domains
      |
      v
Cert Sentinel (scan + validation)
      |
      v
Telegraph / Anjoman Engine API (SSL_VERIFICATION_CERT)
      |
      v
Certificate Verification Results
      |
      v
Risk Engine (project-defined)
      |
      +-----------------------------+
      |                             |
      v                             v
Local Certificate History      Reports / Metrics Exports
(data/certificate-history.json) (report.md, Statseeker JSON/CSV)
      |
      v
StateKeeper Outbox + Sync Client
      |
      v
StateKeeper API (external service)
      |
      v
Dashboard / API Retrieval
```

**Implemented in this repository:** domain loading, Engine request/response validation, status classification, risk engine, local history, StateKeeper sync client/outbox, Statseeker JSON/CSV exports, dashboard data publishing, GitHub Actions workflow.

**External services/components:** Anjoman/Telegraph Engine API (verification), StateKeeper API (event storage/retrieval service), GitHub Actions/Pages (automation/hosting).

## Features

- **TLS certificate verification (Engine API):** Uses the documented API-key endpoint (`POST /engine/ask`) with `SSL_VERIFICATION_CERT` and `{ host }`.
- **Strict response validation:** Rejects non-intent/malformed/unexpected responses as `UNVERIFIED` instead of guessing.
- **Certificate status classification:** `OK`, `INVALID`, `UNVERIFIED` for current Engine SSL checks.
- **Risk scoring:** Project-defined risk levels/scores (see below); `UNKNOWN` is not treated as zero risk.
- **Historical certificate tracking:** Appends scan records to `data/certificate-history.json` and tracks status changes.
- **StateKeeper event synchronization:** Deterministic event IDs, local outbox (`data/statekeeper-outbox.json`), acknowledged-ID tracking (`data/statekeeper-synced.json`), retry on later runs.
- **Per-domain history retrieval (StateKeeper API):** Supported by StateKeeper endpoints when the service is available.
- **Dashboard and reporting:** Generated dashboard JSON + static dashboard UI; Markdown scan report.
- **JSON/CSV metrics exports:** Statseeker-oriented exports (`reports/statseeker-metrics.json`, `.csv`).
- **Automated GitHub Actions scanning:** Tests + scheduled/manual scan workflow (`.github/workflows/sentinel.yml`).

## Risk scoring

Risk scoring is implemented in `src/intelligence/risk-engine.ts`. Thresholds are project-defined:

| Condition | Risk level | Risk score |
|---|---|---:|
| Invalid / expired certificate result | CRITICAL | 100 |
| Expiry date is in the past | CRITICAL | 100 |
| 0-7 days remaining | CRITICAL | 95 |
| 8-14 days remaining | HIGH | 80 |
| 15-30 days remaining | MEDIUM | 50 |
| More than 30 days remaining | LOW | 10 |
| Unverified / insufficient or unparsable expiry data | UNKNOWN | `null` |

Notes:
- Risk scores are **project-defined monitoring indicators**, not independent security certifications.
- `UNKNOWN` means insufficient verification/expiry data; it does **not** mean safe.
- The current `SSL_VERIFICATION_CERT` Engine schema is boolean (`certificate_valid`) only. Cert Sentinel does **not** fabricate expiry date, issuer, or days remaining when they are unavailable.

## Installation and setup

### Requirements

- Node.js 22+ (workflow uses Node 22)
- npm

### Clone and install

```powershell
git clone https://github.com/BigJO22/cert-sentinel.git
cd cert-sentinel
npm ci
```

### Configure environment

Copy `.env.example` to `.env` and set values locally (never commit `.env`):

```text
TELEGRAPH_API_KEY=replace_with_your_key
WARN_DAYS=21
# Optional override (defaults to documented Engine API-key endpoint)
# TELEGRAPH_API_URL=https://backend.telegraphprotocol.com/engine/ask

# Optional StateKeeper integration
STATEKEEPER_URL=http://127.0.0.1:7860
```

Compatibility notes:
- `ANJOMAN_API_KEY` / `ANJOMAN_API_URL` are accepted as fallbacks.
- `STATEKEEPER_URL` is optional. If unset, Cert Sentinel keeps StateKeeper events queued locally.

### Configure domains

Add one hostname per line to `domains.txt` (preferred) or `src/domains.txt`.
- Blank lines and `#` comments are ignored.
- Root `domains.txt` takes priority when it contains at least one domain.

### Run tests and scan

```powershell
npm test
npm run scan
```

Useful scripts (`package.json`):
- `npm test` - runs automated Node/TS tests (`tsx --test ...`)
- `npm run scan` - runs the Cert Sentinel scan (`tsx src/test.ts`)
- `npm start` / `npm run go` - aliases for scan

### Scan outputs

A scan writes/updates:
- `report.md`
- `data/certificate-history.json`
- `reports/statseeker-metrics.json`
- `reports/statseeker-metrics.csv`

The scan exits with code `1` when a domain is `INVALID`, `UNVERIFIED`, or `EXPIRING` (or when request errors occur), so CI can surface monitoring failures.

## StateKeeper integration

StateKeeper is used as an external event-storage/retrieval API for Cert Sentinel certificate records.

**Deployed API (current):** https://statekeeper-walrus.onrender.com

### How synchronization works

1. Cert Sentinel scans a domain and evaluates the Engine response.
2. The result is recorded locally in `data/certificate-history.json` first.
3. Cert Sentinel builds a StateKeeper event (including status, risk, timestamps, and available Engine metadata).
4. The event gets a deterministic SHA-256 `event_id` derived from `domain + checkedAt`.
5. Pending/unsynced events are queued in `data/statekeeper-outbox.json`.
6. The client POSTs events to StateKeeper and only marks them acknowledged after a successful API response (`ok: true`).
7. Acknowledged IDs are stored in `data/statekeeper-synced.json` to avoid unnecessary duplicate submissions.
8. If StateKeeper is unavailable, the local scan history remains intact and pending events stay in the outbox for a later retry.

### Endpoints used / supported

- `POST /api/certificates/events` - submit a certificate event
- `GET /api/certificates/latest` - retrieve latest certificate events
- `GET /api/certificates/{domain}/history` - retrieve per-domain certificate history

### Environment configuration

```text
STATEKEEPER_URL=https://statekeeper-walrus.onrender.com
```

For local development (StateKeeper running separately):

```text
STATEKEEPER_URL=http://127.0.0.1:7860
```

### Retry / idempotency behavior (implemented in client)

- Deterministic IDs prevent duplicate logical events.
- Outbox is durable on local disk.
- Acknowledged IDs are persisted separately.
- Failed deliveries are logged as warnings and retained for retry.
- Sync runs after local history/report generation in the scan workflow.

### Important storage limitation (current deployment)

The current Render deployment uses **`/tmp/statekeeper.db` on the free tier**. This is **ephemeral storage** and may be lost on restart/redeploy/sleep. Do **not** treat the current deployment as durable or permanent storage.

## Statseeker integration

Cert Sentinel currently produces **Statseeker-oriented JSON and CSV exports** (export-only integration):

- `reports/statseeker-metrics.json`
- `reports/statseeker-metrics.csv`

This repository does **not** claim direct live Statseeker ingestion. A production-native integration would require a Statseeker deployment-specific collector/CDT mapping and verified ingestion path.

See: `docs/STATSEEKER-INTEGRATION.md`.

## Testing

Run the automated test suite:

```powershell
npm test
```

Current automated tests cover:
- Engine API client request/response handling and strict SSL verification evaluation (`src/engine/client.test.ts`)
- Risk engine classification/scoring (`src/intelligence/risk-engine.test.ts`)
- Statseeker metric/CSV export mapping (`src/statseeker/metrics.test.ts`)
- StateKeeper outbox/sync behavior (queue when unconfigured, retain on failure, ack/dedupe on success) (`src/statekeeper/client.test.ts`)

The tests use mocked/fake responses and do not require live paid Engine requests.

## Limitations and future improvements

- **Ephemeral StateKeeper storage (current free-tier deployment):** `/tmp/statekeeper.db` can be lost on restart; durable storage would require a persistent disk/database deployment.
- **External service dependency:** verification depends on Anjoman/Telegraph Engine availability and API credentials.
- **Limited certificate metadata from current intent schema:** `SSL_VERIFICATION_CERT` currently provides boolean validity; expiry/issuer/days-remaining may be unavailable.
- **Signal hash is not settlement proof:** `signal_hash` is Engine response metadata when returned; Cert Sentinel does not independently verify on-chain settlement.
- **Statseeker is export-only:** JSON/CSV exports are implemented; direct live Statseeker ingestion is not.
- **Dashboard data source:** the dashboard reads generated JSON (`docs/dashboard-data.json`), not a live backend API.

Potential improvements:
- durable StateKeeper persistence (managed DB/persistent volume)
- richer certificate evidence when schema/provider supports it
- authenticated dashboard/API views
- alerting/notifications for critical status changes
- verified Statseeker collector integration

## Project links

- GitHub: https://github.com/BigJO22/cert-sentinel
- Dashboard: https://bigjo22.github.io/cert-sentinel/
- StateKeeper API: https://statekeeper-walrus.onrender.com

## Evidence and transparency

- **Implemented locally in this repo:** scan/verification pipeline, risk scoring, history, StateKeeper sync client + outbox/idempotency logic, Statseeker exports, dashboard/report generation, automated tests.
- **Locally verified in this workspace:** automated tests pass (see final report in this resubmission task).
- **External/runtime claims to treat carefully:** live upstream Engine availability, deployed StateKeeper uptime/persistence, and any production ingestion are environment-dependent and should be verified separately.

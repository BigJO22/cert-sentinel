# Cert Sentinel

**Telegraph-powered TLS certificate intelligence with historical risk tracking, persistent event storage, and Statseeker-oriented metrics exports.**

Built for the Telegraph Protocol / Anjoman Season II hackathon.

## Problem

Expired or invalid TLS certificates can disrupt websites and APIs. Cert Sentinel checks configured domains through the documented Anjoman/Telegraph Engine API (`SSL_VERIFICATION_CERT` intent), classifies the returned intent-shaped result, tracks status over time, and creates monitoring-oriented exports.

By integrating StateKeeper, Cert Sentinel also provides a persistent record of certificate intelligence that can be retrieved through an API.

## Current capabilities

- Reads one hostname per line from `domains.txt` or, if that file is empty, `src/domains.txt`.
- Calls the configured Anjoman Engine API endpoint using the canonical `SSL_VERIFICATION_CERT` intent (`params.host`).
- Accepts only intent-shaped Engine responses with `result_shape="intent"`, `field_status.certificate_valid="ok"`, and a boolean `result.certificate_valid`.
- Classifies results as `OK`, `INVALID`, or `UNVERIFIED`.
- Keeps risk scoring and reporting, while marking unavailable expiry, issuer, and days-remaining information as unknown.
- Appends each scan result to `data/certificate-history.json` and detects status changes.
- Generates `report.md`.
- Exports latest per-domain metrics to `reports/statseeker-metrics.json` and `.csv`.
- Synchronizes certificate events with StateKeeper.
- Maintains a durable outbox for certificate events awaiting delivery.
- Tracks acknowledged event IDs to prevent unnecessary duplicate submissions.
- Supports historical certificate-event backfilling.
- Runs tests and scheduled scans through GitHub Actions.

## Architecture

```text
             DOMAIN TARGETS
                    |
                    v
              CERT SENTINEL
                    |
                    v
        ANJOMAN / TELEGRAPH ENGINE
                    |
                    v
          RESPONSE VALIDATION
                    |
                    v
          STATUS CLASSIFICATION
                    |
                    v
              RISK ENGINE
                    |
          +---------+---------+
          |         |         |
          v         v         v
       HISTORY   REPORTS   METRICS
          |
          v
     STATEKEEPER OUTBOX
          |
          v
      STATEKEEPER API
          |
          v
     SQLITE EVENT STORE
          |
          v
    HISTORY / LATEST API
```

Cert Sentinel handles certificate verification, classification, risk assessment, and local history. StateKeeper provides persistent certificate-event storage and retrieval.

## Setup

Requirements: Node.js 22 or later and npm.

```powershell
npm install
```

Create a local `.env` file (never commit it):

```text
TELEGRAPH_API_KEY=your_key_here
WARN_DAYS=21

# Optional; defaults to the documented API-key Engine endpoint:
# TELEGRAPH_API_URL=https://backend.telegraphprotocol.com/engine/ask

# StateKeeper API
STATEKEEPER_URL=http://127.0.0.1:7860
```

`ANJOMAN_API_KEY` / `ANJOMAN_API_URL` are still accepted for backward compatibility, but `TELEGRAPH_API_KEY` / `TELEGRAPH_API_URL` are preferred.

Add domains to `domains.txt` or `src/domains.txt`, one hostname per line. Blank lines and lines beginning with `#` are ignored. The root `domains.txt` takes priority when it contains at least one domain.

## Running Cert Sentinel

```powershell
npm test
npm run scan
```

`npm run go` remains available as an alias.

A scan writes:

- `report.md`
- `data/certificate-history.json`
- `reports/statseeker-metrics.json`
- `reports/statseeker-metrics.csv`

The scan exits with code 1 if any domain is `INVALID` or `UNVERIFIED` (and would also fail for `EXPIRING` if that status is ever produced). This is intentional for CI monitoring.

## Risk scoring

| Condition | Risk level | Score |
|---|---|---:|
| More than 30 days remaining | LOW | 10 |
| 15–30 days remaining | MEDIUM | 50 |
| 8–14 days remaining | HIGH | 80 |
| 0–7 days remaining | CRITICAL | 95 |
| Invalid/expired | CRITICAL | 100 |
| Not verified / insufficient expiry data | UNKNOWN | null |

These are Cert Sentinel's own heuristic thresholds, not official Statseeker scoring. `UNKNOWN` is deliberately not represented as zero risk.

The current `SSL_VERIFICATION_CERT` intent schema provides a boolean `certificate_valid` result. Cert Sentinel does not fabricate expiry dates, issuer names, or days remaining when the engine does not provide them.

## StateKeeper integration

StateKeeper is the persistent storage and retrieval component of Cert Sentinel's certificate-intelligence workflow.

Instead of relying only on local scan history, Cert Sentinel can send certificate events to StateKeeper for storage in its SQLite database.

### Event submission

Certificate events are submitted through:

```http
POST /api/certificates/events
```

Events can contain:

- Event ID
- Domain
- Certificate status
- Check timestamp
- Expiry information when available
- Risk level and score
- Certificate issuer when available
- Miner ID and miner name
- Miner rank
- Cost information
- Signal hash
- Receipt hash
- Verification source

### Persistent storage and retrieval

StateKeeper provides these certificate endpoints:

| Endpoint | Purpose |
|---|---|
| `POST /api/certificates/events` | Store a certificate event |
| `GET /api/certificates/latest` | Retrieve the latest certificate events |
| `GET /api/certificates/{domain}/history` | Retrieve the history for a domain |

The database uses a unique event ID to prevent the same certificate event from being stored more than once.

The certificate-event storage also supports historical records and retrieval of the latest event per domain.

### Durable synchronization

The Cert Sentinel StateKeeper client uses two local files:

```text
data/statekeeper-outbox.json
data/statekeeper-synced.json
```

The outbox holds events waiting to be delivered.

The synced file tracks event IDs acknowledged by StateKeeper.

The synchronization process:

1. Converts a local certificate record into a StateKeeper event.
2. Generates a deterministic SHA-256 event ID from the domain and check timestamp.
3. Checks whether the event has already been queued or acknowledged.
4. Adds new events to the outbox.
5. Submits pending events to StateKeeper.
6. Checks the API response for successful acknowledgement.
7. Records acknowledged event IDs.
8. Removes successfully acknowledged events from the outbox.
9. Retains failed deliveries for subsequent synchronization attempts.

The client also supports historical backfilling through `syncCertificateHistory()`.

This approach helps preserve certificate events when StateKeeper is temporarily unavailable.

**Retry limitation:** Pending events are retained for later synchronization attempts. The current client does not implement a separate background retry scheduler.

### Running StateKeeper locally

For local development, StateKeeper can be started from its own repository:

```powershell
cd "C:\Users\Bit Locker\Documents\statekeeper-walrus"

$env:STATEKEEPER_MOCK = "1"

.\.venv\Scripts\python.exe -m uvicorn statekeeper.app:app --host 127.0.0.1 --port 7860
```

The local API is available at:

```text
http://127.0.0.1:7860
```

The mock setting is for local development and testing, not a production deployment configuration.

Cert Sentinel uses StateKeeper's certificate-event API. This integration does not depend on or claim to implement all of StateKeeper's separate memory-assistant capabilities.

## Statseeker integration status

**Implemented:** Structured JSON and CSV metric exports designed to be consumed by an agreed Statseeker-side collector or integration service.

**Not yet verified:** Direct ingestion into a live Statseeker instance.

A production-native integration requires a Statseeker instance/version and a supported deployment-specific collector, Custom Data Type configuration, or approved integration service. This repository does not invent a REST write endpoint or claim a live connection that has not been tested.

See [Statseeker integration notes](docs/STATSEEKER-INTEGRATION.md).

## Telegraph/Anjoman Engine evidence and limitations

The application records Engine response metadata when returned, including:

- `miner_id`
- `miner_name`
- `cost_usd`
- `signal_hash`
- Intent and field-status validation details

`signal_hash` represents the Engine raw-answer hash when provided. This application does not independently verify blockchain settlement.

The scan uses the documented API-key Engine endpoint (`/engine/ask`) with canonical intent and parameters.

It does not use `/agent/chat` for certificate checks because this workflow requires deterministic, machine-readable intent responses.

A successful local client test does not establish that the upstream Engine is currently available. Upstream errors must be treated as unverified certificate results.

## GitHub Actions

Add `TELEGRAPH_API_KEY` under:

Repository Settings → Secrets and variables → Actions → New repository secret.

The legacy `ANJOMAN_API_KEY` is also supported.

The workflow runs tests, performs scheduled scans, and handles report and metric exports.

A failed certificate scan should not cause useful generated results to be discarded when valid history is available. However, invalid or unverified certificate results should remain visible as monitoring failures.

Never put API keys in source files or commit `.env`.

## Project layout

```text
src/
  test.ts
  engine/
    client.ts
  history/
    tracker.ts
  intelligence/
    risk-engine.ts
    risk-engine.test.ts
  statseeker/
    metrics.ts
    metrics.test.ts
  statekeeper/
    client.ts
    client.test.ts

docs/
  index.html
  dashboard-data.json
  STATSEEKER-INTEGRATION.md
  report.md
  reports/

.github/
  workflows/
    sentinel.yml

data/
  certificate-history.json
  statekeeper-outbox.json
  statekeeper-synced.json
```

Runtime data under `data/` should not be committed as a source of machine-specific state.

## Testing

Cert Sentinel:

```powershell
npm test
```

StateKeeper certificate storage and API tests:

```powershell
.\.venv\Scripts\python.exe -m pytest -q tests\test_certificates.py tests\test_statekeeper.py
```

The StateKeeper tests cover certificate-event recording, duplicate prevention, historical records, latest-event retrieval, and database persistence.

They also verify persistence of the newer miner metadata fields:

- `miner_id`
- `miner_name`
- `signal_hash`

## Verification status and limitations

The following distinctions are important:

**Verified locally:**

- StateKeeper certificate-event storage and retrieval.
- Duplicate event prevention.
- Historical certificate-event persistence.
- Miner metadata persistence.
- StateKeeper certificate API tests.
- Cert Sentinel automated tests from previous local test runs.

**Still requiring further verification:**

- Successful live upstream certificate verification.
- End-to-end synchronization against a publicly deployed StateKeeper instance.
- Production deployment and remote availability of StateKeeper.
- Direct live Statseeker ingestion.

The local StateKeeper integration has been exercised in development/mock mode. This must not be confused with proof of a production deployment.

## Project objective

Cert Sentinel aims to make TLS certificate monitoring more transparent, traceable, and useful by combining automated certificate intelligence, risk assessment, historical monitoring, and persistent event storage.

Through StateKeeper, certificate events can extend beyond individual scans into a retrievable historical record, providing a foundation for continuous certificate monitoring and infrastructure security.
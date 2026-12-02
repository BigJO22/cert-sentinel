# Cert Sentinel

**Telegraph-powered TLS certificate intelligence with historical risk tracking and Statseeker-oriented metrics exports.**

Built for the Telegraph Protocol / Anjoman Season II hackathon.

## Problem

Expired or invalid TLS certificates can disrupt websites and APIs. Cert Sentinel checks configured domains through the existing Anjoman/Telegraph `SSL_VERIFICATION_CERT` gateway, classifies the returned evidence, tracks status over time, and creates monitoring-oriented exports.

## Current capabilities

- Reads one hostname per line from `domains.txt` or, if that file is empty, `src/domains.txt`.
- Calls the configured Telegraph/Anjoman gateway using the `SSL_VERIFICATION_CERT` intent.
- Retries responses until specialist delivery is returned or retry attempts are exhausted.
- Classifies results as `OK`, `EXPIRING`, `INVALID`, or `UNVERIFIED`.
- Calculates a project-defined certificate risk level and score when enough evidence is available.
- Appends each scan result to `data/certificate-history.json` and detects status changes.
- Generates `report.md`.
- Exports latest per-domain metrics to `reports/statseeker-metrics.json` and `.csv`.
- Runs tests and scheduled scans through GitHub Actions.

## Setup

Requirements: Node.js 22 or later and npm.

```powershell
npm install
```

Create a local `.env` file (never commit it):

```text
ANJOMAN_API_KEY=your_key_here
WARN_DAYS=21
# Optional; defaults to the gateway URL already used by this project:
# ANJOMAN_API_URL=https://anjoman.ai/api/engine/ask
```

Add domains to `domains.txt` or `src/domains.txt`, one hostname per line. Blank lines and lines beginning with `#` are ignored. The root `domains.txt` takes priority when it contains at least one domain.

## Run

```powershell
npm test
npm run scan
```

`npm run go` remains available as an alias. A scan writes:

- `report.md`
- `data/certificate-history.json`
- `reports/statseeker-metrics.json`
- `reports/statseeker-metrics.csv`

The scan exits with code 1 if any domain is `EXPIRING`, `INVALID`, or `UNVERIFIED`. This is intentional for CI monitoring.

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

## Statseeker integration status

**Implemented:** structured JSON and CSV metric exports designed to be consumed by an agreed Statseeker-side collector or integration service.

**Not yet verified:** direct ingestion into a live Statseeker instance. Statseeker documents its REST API and Custom Data Types (CDTs); the available API resources can vary by deployment, and CDTs extend the data collected by Statseeker's polling process. A production-native integration requires a Statseeker instance/version and a supported deployment-specific CDT/collector or approved integration service. This repository does not invent a REST write endpoint or claim a live connection that has not been tested.

See [Statseeker integration notes](docs/STATSEEKER-INTEGRATION.md).

## Telegraph evidence and limitations

The app records delivery metadata, miner rank, cost and receipt hash only when the gateway returns them. A returned receipt hash is recorded as response metadata; this application does not independently verify blockchain settlement. A specialist delivery label alone is not described here as proof of rank-1 status.

## GitHub Actions

Add `ANJOMAN_API_KEY` under repository Settings → Secrets and variables → Actions → New repository secret. The workflow runs tests, performs a scan, and uploads the report and metric exports as an artifact. Do not put API keys in source files or commit `.env`.

## Project layout

```text
src/
  test.ts                     # scan runner and report generation
  history/tracker.ts          # append-only local scan history
  intelligence/risk-engine.ts # project-defined certificate risk scoring
  intelligence/risk-engine.test.ts
  statseeker/metrics.ts       # JSON/CSV metric mapping
  statseeker/metrics.test.ts
```

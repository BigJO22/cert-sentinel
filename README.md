# Cert Sentinel 🔎

**An autonomous agent that verifies your domains' TLS/SSL certificates through Telegraph's decentralized intelligence network — every verdict answered by a ranked specialist miner and settled on-chain.**

Built for the Telegraph / Anjoman Season II hackathon · Apps & Agents track.

## The problem
Expired or invalid TLS certificates cause real outages and slip past teams constantly. Normal monitors trust a single checker. Cert Sentinel instead *buys* its answer from **Telegraph** — a market of specialist miners ranked by proven accuracy — so every verdict comes from the best-performing miner and ships with an **on-chain payment receipt** anyone can verify.

## What it does
- Reads a list of domains (`domains.txt`).
- Asks Telegraph's `SSL_VERIFICATION_CERT` intent via the Anjoman gateway.
- Retries until a **specialist** miner answers — never trusts a general-model fallback.
- Classifies each: ✅ OK · ⚠️ EXPIRING (≤ WARN_DAYS) · ❌ INVALID/expired · 🚫 UNVERIFIED.
- Writes `report.md` with issuer, days-left, and the on-chain receipt per check.
- Exits non-zero when any domain is bad — so CI / GitHub Actions fails loudly.

## Why it's different
- **Verified, not assumed.** Only `delivery: "specialist"` rank-1 answers count; a fallback is marked UNVERIFIED, never OK.
- **On-chain proof.** Every check settles a micro-fee against Telegraph escrow and returns a `receipt_hash` — auditable evidence the verdict was really bought from the network.
- **Autonomous.** Runs on a schedule via GitHub Actions; no server, no per-call wallet signing.

## How it works
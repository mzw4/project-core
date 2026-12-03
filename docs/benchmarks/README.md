# Benchmarks and comparisons

This directory indexes runtime performance comparisons, load tests, and model/provider evaluations. Each report owns its exact measurements, revision, workload, environment, and limitations; the newest date or fastest single run is never automatically current or applicable evidence.

Follow [Performance measurement and interpretation](../performance/measurement.md) for planning matched control-vs-candidate comparisons, reporting distributions (`p50`, mean, `p95`), and validating benchmark drivers. Follow [Verification — Spending](../../.agents/rules/verification.md#spending) before any paid provider or cloud benchmark.

## Organization

- Group growing benchmark topics as `docs/benchmarks/<topic>/README.md` pointing to dated campaign records under `<topic>/<year>/YYYY-MM-DD-<question>.md`.
- Keep raw traces, huge JSON dumps, credentials, and private transcripts outside Git; reference stable artifact locations when retention is needed.
- Always distinguish synthetic authored corpora from real production workloads, and keep accuracy/quality, coverage/refusal rate, latency, and exact cost visibly separate.

## Active benchmark topics

- *(No benchmark topics recorded yet.)*

[Performance contracts](../performance/README.md) · [Verification records](../verification/README.md) · [Documentation map](../README.md)

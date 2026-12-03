---
name: performance
description: >-
  Read before planning, implementing, reviewing, or diagnosing executable behavior or runtime
  data flow, including ordinary features and new files; exclude prose-only edits.
---

# Bound work and preserve meaning

Before choosing data structures or algorithms—and whenever reviewing executable code—trace one complete operation through its callers and nested helpers. Identify who fetches, scans, serializes, copies, locks, or transfers data, which fields callers actually consume, and where costs repeat across requests, records, observers, or frames. Separate one-time setup from recurring cost and identify every dimension that grows with input, population, or accumulated history. A bounded output size does not prove bounded computation or memory.

Use existing semantic owners and query helpers. When multiple stages need the same prepared data, compute it at first actual use and pass the result while its inputs, permissions, and lifetime still match. A freshness or authority check may require a fresh read even within the same operation. [Document hidden work at the helper's definition](../../rules/implementation.md#validate-and-document-at-boundaries).

Select eligible candidates and only the fields or proof the caller consumes before expensive preparation or hydration. Use exact lookups for known identities and share target-independent work within a compatible read snapshot. Use existing indexes first. Add caches, new indexes, background workers, or batching only for a demonstrated cost or explicit task requirement—never for speculative scale. Any reuse must preserve permissions, actual dependencies, current-format restoration, ordering, and bounded retention; derived preparation is never a second source of authority.

## Match evidence to risk

- **Clear, low-risk removal of repeated pure work:** source reasoning, work counts, and focused correctness checks suffice.
- **Uncertain or invasive runtime optimization:** treat as an experiment—attribute cost first, verify real-caller correctness, and measure isolated before/after effects under matched conditions before adopting.
- **Prioritize recurring hot-path costs** over rare workflows while preserving required functionality and serious correctness or security invariants regardless of frequency.
- **Complete-path claims require complete-path measurements:** fewer helper calls or faster micro-benchmarks alone do not establish end-to-end improvement.

Follow [Verification](../../rules/verification.md#choose-the-execution-location) for execution location. Distinguish ordinary workloads, required pass gates, required measurements, and exploratory runs. Stress only relevant dimensions. State the question, pass condition, and stopping rule before expensive runs. Repeat runs for variance and reproducibility; never cherry-pick a favorable sample. Preserve semantic correctness, privacy, and honest failure reporting.

## Read only the matching performance chapter

Ordinary feature work reads this core, not every chapter below. Load a chapter only when your task touches that mechanism:

- **Repeated collection scans, staged preparation, caching, derived invalidation, retained history, or large exports:** read [Preparation, reuse, and retained data](../../../docs/performance/preparation.md).
- **Queues, background workers, async coordination, recurring scheduling, coalescing, backpressure, or admission guards:** read [Scheduling, admission, and fairness](../../../docs/performance/scheduling.md).
- **Database queries, schemas, indexes, transactions, batching, hot/cold storage, or read/write lanes:** read [Storage execution and transactional persistence](../../../docs/performance/storage.md).
- **Adding, changing, or diagnosing any runtime limit, cap, or unbounded growth dimension:** read [Limit rationale and entry structure](../../../docs/limits/README.md#entry-structure) and the owning feature's limit inventory.
- **Planning benchmarks, instrumentation, profiling, or interpreting timing and capacity results:** read [Performance measurement and interpretation](../../../docs/performance/measurement.md).

Loading this guidance does not by itself require benchmarks, instrumentation, or optimization. If the existing design meets requirements and review finds no actionable performance defect, leave it unchanged.

# Runtime performance contracts

Every executable code task starts with the short [Performance core](../../.agents/skills/performance/SKILL.md). Read only the detailed chapter below that matches the mechanism you are designing, implementing, reviewing, or diagnosing; these are conditional references, not a required reading bundle.

## Read by affected mechanism

- [Preparation, reuse, and retained data](preparation.md): recurring work, caching and dependency keys, repeated readers, preparing complete results, bounded exports, and memory/CPU scaling.
- [Scheduling, admission, and fairness](scheduling.md): work placement, triggered background jobs, bounded queues, coalescing, backpressure, concurrency ownership, and admission guards.
- [Storage execution and transactional persistence](storage.md): query plans, index tradeoffs, batching, hot/cold data separation, read/write lanes, and transactional safety.
- [Performance measurement and interpretation](measurement.md): planning matched comparisons, reporting CPU/latency distributions (p50, mean, p95), switchable instrumentation, and validating benchmark drivers.

## Related owners

- Active limits, caps, and unbounded growth paths: [Limits tracking](../limits/README.md) and [Limits to revisit](../maintainers/limits-audit.md).
- Benchmark results and historical comparisons: [Benchmarks](../benchmarks/README.md).
- Execution location and paid-run spending controls: [Verification](../../.agents/rules/verification.md).

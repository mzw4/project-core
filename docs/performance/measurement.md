# Performance measurement and interpretation

Part of the [performance contracts](README.md). Use this guide when planning benchmarks, adding optional profiling/instrumentation, validating benchmark drivers, or interpreting and reporting speed, latency, memory, or capacity evidence. [Verification](../../.agents/rules/verification.md) owns execution location and spending limits.

## Planning comparisons

1. **Decide what the result will settle.** State in the task plan: the exact real caller, required functional outcomes, workload, repetition count, and clear criteria for **pass**, **fail**, or **inconclusive**. Honor previously agreed thresholds and workloads; changing them requires an explicit scope decision before running a substitute.
2. **Pick the smallest comparison that answers the question.** Use a focused real-caller diagnostic to measure a single operation's cost and call frequency; measure the complete end-to-end journey to claim an overall user-visible improvement. Keep heavy diagnostic instrumentation separate from clean timings used to claim speedups.
3. **Isolate the change (control vs. candidate).** Compare an explicitly named **control** revision against the **candidate** revision built on the same baseline. Apply any shared correctness bug fix to both control and candidate before comparing. Keep every result permanently tied to its exact Git commit, settings, and inputs.
4. **Schedule comparable, interleaved runs.** Freeze the run order before starting. Interleave control and candidate runs (`A, B, A, B, ...`) on the same matched hardware so warm-up, thermal drift, or background load does not systematically bias one side. When reusing valid control runs across independent candidates, verify source, build, workload, settings, instrumentation, and machine conditions match exactly, and count each run once.
5. **Stop repeats invalidated by a proven common defect.** If an environmental or setup bug prevents both versions from performing required work (for example authentication fails or the workload stalls), halt remaining unstarted repeats, record the exact cause, clean up owned resources, repair the setup, and start fresh identified runs. Never silently drop slow runs or unexplained intermittent failures—keep valid collected runs visible.
6. **Verify equivalent work before comparing speed.** A candidate that skips required work, drops errors, or fails functional checks cannot claim lower CPU or faster latency. Preserve failures and mark unequal-work runs **inconclusive**.

## Reporting results

Report complete, unambiguous measurements—never isolated cherry-picked numbers:

- **Primary headline metrics:** lead with the core cost and throughput metrics for the measured system (for example CPU usage as `% of 1 logical core = 100 × CPU seconds / elapsed wall seconds`, throughput/completed work per second, end-to-end latency, peak RSS/heap memory, and database/storage cost). Report server, database, worker, and client/load-generator CPU separately rather than hiding bottlenecks inside one blended number.
- **Distributions, never averages alone:** report **median (p50)**, **arithmetic mean**, and **p95** (plus **p99** when tail latency matters) together with unambiguous units, sample count `n`, and exact measurement window. Keep per-run statistics distinct from pooled distributions (a median of run p95s is not a pooled p95).
- **Explicit comparisons:** label columns explicitly (`Control` vs. `Candidate`) or define arrows clearly (`control → candidate`) and keep units on every number. Separate steady-state, cold-start, warm-up, reconnect, recovery, and teardown windows.
- **Parallelism trades latency for CPU:** parallelism can reduce wall-clock latency while increasing total CPU or memory; report both.
- **Scope capacity claims honestly:** state the exact workload shape, concurrency, data size, and completed actions. Uniform scattered load does not qualify skewed hot-spot contention (many senders hitting one target); isolated helper benchmarks do not qualify complete end-to-end capacity; a timed-out run is incomplete, never a pass.

## Optional instrumentation that can be switched off

- **Zero overhead when disabled:** a disabled profiler or recorder must skip optional clock reads, argument scans, allocations, timers, and listeners. Retain only checks and bounds required for normal correctness and safety.
- **Bound diagnostic retention during preparation:** enforce byte, record, and traversal limits *while collecting* rather than constructing huge payloads only to discard or redact them afterward. Account for recent buffers, active captures, and pending flush queues together.
- **Never alter production semantics:** optional observation must never throw errors into production paths, change validation outcomes, or leak into later recording sessions after `stop()`. Attach cleanup immediately upon resource acquisition.
- **Distinguish missing from zero:** disabled, missing, unavailable, and truncated telemetry must stay explicitly distinct from a measured `0`.

## Validating a benchmark driver

Before trusting benchmark numbers, verify the harness itself:

- Confirm the exact built code and effective settings actually served the measured requests (rebuilding a directory does not prove a running daemon reloaded it).
- Validate generated fixtures through normal domain validators before timing.
- Confirm every simulated participant actually completed the intended work across the full interval—verify sustained activity after errors or refusals so a silently stalling load generator does not look like fast low-CPU execution.
- Keep correctness inspection outside timed sections and avoid cloning or re-encoding live state in ways that distort cache eligibility or allocation baselines.
- Match production freeze/mutability and cache lifecycles: a deeply frozen static fixture can hide repeated recomputation that occurs in mutable live state, and sampling profiler overhead itself can trigger cooperative time-budget exits—rank hotspots with sampling, then confirm gains with clean unsampled runs.

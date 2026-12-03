# Scheduling, admission, and fairness

Part of the [performance contracts](README.md). Read when designing, implementing, or reviewing queues, background workers, async coordination, recurring timers, coalescing, backpressure, or admission controls. [Verification](../../.agents/rules/verification.md) selects checks.

## Work placement and buffering

Match each kind of work to its proper execution boundary:

| Work category | Execution boundary | Safe optimization / deferral |
| --- | --- | --- |
| Authoritative validation and state transitions | Ordered semantic mutation owner | Compute only affected rules; never delegate authorization to clients or models |
| State, receipts, audit records, required invalidations | Short atomic database transaction | Parameterized batched writes; keep external network/model I/O outside locks |
| Slow external APIs, AI calls, emails, webhooks | Bounded async workers driven by durable jobs and deadlines | Coalesce compatible opportunities, reuse valid caches, preserve operation/billing IDs |
| Read views, feeds, paginated lists | Scoped read lane / indexed queries | Cursor pagination, targeted invalidation on real changes; never poll hidden UI panels |
| Optional diagnostics and telemetry | Bounded local buffer and async flush | Drop or supersede optional pending snapshots explicitly; never block critical paths |
| Bulk exports and snapshots | Fixed-revision read snapshot outside live mutation lane | Stream in bounded pages with backpressure and atomic publication |
| CPU-intensive computation | Eliminate avoidable work first; bounded slices or dedicated worker if measured | Pass compact inputs/results; never clone giant state trees every tick |

- **`async` does not offload CPU:** wrapping synchronous CPU work in an `async` function, `Promise`, or coroutine still blocks the calling event loop or worker thread. Optimize traversal and allocations before introducing worker threads or queues.
- **Isolate async context on detached timers and queued callbacks:** background timers and queue runners must enter a clean execution/authority context so they never accidentally inherit an earlier request's transaction, cancellation signal, or caller identity.
- **Parallelize only independent preparation:** one authoritative writer does not force independent read preparation or external requests to run serially. Capture inputs from an accepted read snapshot, run independent work concurrently within explicit bounds, and revalidate dependencies and authority before applying results.

## Triggered background work

Prefer durable, event-driven wakeups over idle polling loops:

1. **The durable job row is the queue.** Commit the job durably inside the authoritative transaction; return a lightweight post-commit wakeup signal with the earliest due timestamp.
2. **Make wakeups lost-wakeup safe.** If a new wakeup arrives while a worker is actively running or finishing cleanup, record a dirty generation / next-due marker and recheck before going idle. Coalesced notifications wake workers; committed database rows authorize work.
3. **Recover cleanly on startup and shutdown.** On startup, run bounded uncertain-work reconciliation plus one scan for queued/due jobs (recovering any crash between commit and notification). On shutdown, stop claiming new work and settle or cleanly record in-flight claims without automatically replaying external side effects.
4. **Distinguish wall clocks from domain/application clocks.** Pausing or adjusting a domain clock must not corrupt operational timeouts or retry backoff, and vice versa.

## Bounded queues, coalescing, and backpressure

**Queues smooth short bursts; they never create sustainable capacity.** Every buffer, queue, and concurrency pool must have explicit bounds (count, bytes, and max wait age) and a defined overflow policy:

- **Know what may coalesce vs. what may never be dropped:** replaceable state snapshots (such as latest position or UI view refresh) and optional diagnostic traces may safely coalesce to the newest version. Discrete commands, committed events, permission revocations, billing records, and idempotency receipts may **never** be silently dropped or merged.
- **Scope concurrency limits to the actual protected resource:** per-entity ordering, host CPU/memory, database connections, external provider rate limits, and user budgets are distinct bottlenecks. Ordering one resource's mutations must not needlessly serialize unrelated resources.
- **Scope cooldowns and circuit breakers to the failing resource:** when one external provider or lane hits a rate limit or failure stop, pause only dependent work for that resource without stalling independent workers. Check stop flags before expensive preparation.
- **Prevent starvation and microtask monopolies:** yield cooperatively between batches of subscribers/viewers so one heavy fan-out cannot starve interactive requests or health checks. Give interactive work priority over not-yet-started optional background work without cancelling or retrying already-dispatched paid work.
- **Fail explicitly under overload:** reject excess work pre-dispatch with explicit backpressure (for example HTTP `503 Service Unavailable` with `Retry-After` or a typed `busy` outcome) rather than letting memory grow unboundedly until an OOM crash.

## Admission diagnostics

When an admission guard, queue limit, or deadline rejects work, retain the exact internal stage and refusal cause in existing bounded outcomes/diagnostics—distinguishing admission overload, transport/provider failure, invalid output, lost authority, stale dependencies, and application errors. Include the resource name, configured limit, and observed count when already known (without extra scans or private payload dumps), even when the user-facing response stays concise and safe.

## Scale incrementally by measured gates

Scale population, data volume, request rate, fan-out density, and retained history as independent dimensions. Advance architecture (simple modular single process → indexed queries and dirty-set batching → hot/cold data separation and dedicated workers → partitioned/distributed ownership) only when measured evidence meets a concrete bottleneck gate—never add brokers, caches, or distributed locks speculatively.

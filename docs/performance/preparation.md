# Preparation, reuse, and retained data

Part of the [performance contracts](README.md). Read when designing, implementing, or reviewing recurring work, collection scans, caches, derived projections, repeated readers, or large exports. [Verification](../../.agents/rules/verification.md) selects checks.

## Design recurring work before implementation

For any new repeated query, periodic process, or publication loop, identify every dimension that grows independently: active entities or records, nearby or related items, subscribers/viewers, elapsed intervals, and accumulated history or receipts. Estimate `caller frequency × candidates visited × work per candidate`, including cold index rebuilds and serialization costs.

- **A bounded output does not prove bounded work.** Paging 20 items still scales poorly if every request scans, hydrates, or validates 50,000 rows first.
- **Separate active lookup from retained history.** Completing an active operation that depends on a few live holds or active records should query those active records directly via an index rather than rescanning every finished historical receipt. Keep historical records for accounting/audit without putting them on hot-path loops.
- **Incremental aggregates over append-only logs:** when repeatedly computing totals, counts, or pending-work summaries over an append-only ledger or journal, reconstruct once on startup and update incrementally from each committed event using identical replay rules—updating derived financial values only after durable persistence succeeds.
- **Reject provable failures early:** before branching, sorting, or building expensive explanation payloads, reject provably impossible or already-oversized cases using exact lower bounds without repeatedly re-serializing growing structures just to measure their size.

## Caches and exact dependency keys

A cache accelerates reads; it is **never** a second source of authority and never bypasses current permissions or admission checks.

- **Key caches to actual dependencies, not a global revision.** Separate structural inputs, collection membership, and fast-changing values so unrelated updates do not trigger unnecessary rebuilds while every real dependency change invalidates accurately.
- **Time is a dependency.** Countdowns, expiries, and time-windowed availability change while entity objects and revisions stay identical. Cache timed projections only until their next display or eligibility boundary; never let an unchanged object identity freeze a live countdown.
- **Immutable identity versus mutable drafts:** reuse cached work only when the owner guarantees immutable data and a complete dependency key. Mutable builders/drafts, uncommitted transactions, and restored snapshots must recompute or read live state. A shallowly frozen outer wrapper never proves nested children are immutable.
- **Key by original immutable object before wrapping:** when memoizing computations over immutable definitions, key by the canonical definition before creating per-row stripped copies or wrapper objects (a fresh wrapper per row defeats identity memoization).
- **Avoid writing no-op values that bust caches:** distinguish consumers that genuinely require writes from those that can compute current derived values on read, so unnecessary writes do not churn record identities and invalidate downstream caches.
- **Bounded retention and graceful degradation:** every long-lived cache requires an explicit owner, bounded memory/entry retention, complete invalidation on edit/delete/restore, and safe fallback to exact uncached queries at capacity rather than evicting the entire working set on every scan or silently dropping required results.

## Repeated readers and fresh projections

Before implementing a list, table, feed, or detail reader, count the queries, validations, compilations, and allocations executed **per row** and **across callers**:

- **Hoist invariant work out of loops:** compute shared parent/owner access checks, ancestor chains, observer names, permission scopes, and stateless helpers (for example encoders, compiled regexes, and formatters) once per batch rather than once per row.
- **Match the query to the caller's actual question:** look up a known exact ID directly instead of scanning a collection; short-circuit existence/first-match queries once answered; separate cheap status/eligibility checks from expensive text or body hydration.
- **Share target-independent prerequisites once per read snapshot:** when expanding options across many targets, evaluate actor/caller prerequisites once and skip already-ruled-out options before testing target-specific pairs.
- **Share identical in-flight reads safely:** deduplicate concurrent identical reads only when principal, permissions, filters, and read snapshot match; disable cross-request sharing inside explicit database transactions so transactions always observe their own snapshot.
- **Retain owned immutable preparation across awaits:** if an operation prepared immutable facts needed after an async I/O wait, retain that owned preparation rather than re-fetching from a shared recent cache that another request may have evicted—while still revalidating mutable authority and freshness before final commit.

## Preparing complete results and bounded exports

- **Reserve required baseline before optional enrichment:** when building a size-bounded payload (such as an API response, search context, or model prompt), fit all mandatory fields and required dependency closures first before spending remaining space on optional items. If optional enrichment hits a limit, keep the valid baseline rather than failing the required payload or silently dropping mandatory records.
- **Stream large exports with backpressure:** for exports or reports that legitimately contain a growing complete collection, bound the in-memory working set as well as the write queue—serialize and flush bounded chunks with backpressure rather than materializing an entire multi-megabyte object and serialized string in RAM before writing.
- **Separate cold from warm work:** verify cold construction, warm reuse, insert/update/delete, cancellation, and restore invalidation; a warm-cache measurement never qualifies cold-start or cache-miss behavior.

# Storage execution and transactional persistence

Part of the [performance contracts](README.md). Read before adding or changing database queries, schemas, indexes, transactions, batching, snapshots, or persistence callers. [Verification](../../.agents/rules/verification.md) selects checks.

## Inspect real query plans and connection paths

Before adding or modifying database access—including new callers of existing repository helpers—trace both the **actual connection/transaction lane** and the **real query plan**:

- **A `LIMIT` clause does not bound database work.** Paged queries can still scan, sort, or expand views across an entire table before applying `LIMIT`. Inspect `EXPLAIN (ANALYZE, BUFFERS)` (or your database's equivalent) on representative aged data, checking rows examined, loops, sorts, and buffer reads—not only elapsed wall time on a tiny fresh fixture.
- **Distinguish fresh bulk fixtures from naturally aged data.** Table bloat, skewed distributions, and stale statistics produce different plans than freshly inserted uniform rows.
- **Report cache warmth honestly.** Reading or hashing a table before timing warms database and OS page caches; repeating a query before measuring is warmed evidence. Never present warmed timings as cold-start performance, and never flush shared system caches to manufacture artificial numbers.
- **Eliminate wasted queries first:** prune already-revoked or invalid IDs in memory before issuing database hydration queries, skip empty allocations and no-op transactions when zero eligible rows remain, and count total statements across an entire multi-item batch rather than one single item.

## Compact transactional writes and batching

- **Keep external I/O out of database transactions.** Prepare immutable inputs and perform remote API, file-hashing, or model calls outside transactions; hold database transactions only for short atomic validation, rechecks, writes, and commits.
- **Bound bulk writes safely:** group independent row inserts/updates into bounded parameterized batches (respecting row counts, byte caps, and database parameter limits) rather than issuing N+1 queries per child row, while keeping single-record oversized payloads handled cleanly.
- **Preserve dependency ordering cleanly:** write parent rows before child rows; apply surviving child reparenting before removing structural links or deleting parent batches so batch boundaries and query row ordering cannot trigger spurious foreign-key failures.
- **Distinguish statement count from real latency:** when evaluating query batching or narrower projections, report statement count, sequential round trips, commit count, bytes transferred, lock hold time, and complete caller latency together—fewer round trips can still leave database CPU or local serialization unchanged.
- **Guard append-only shortcuts with real proofs:** use fast append-only insert paths only when the owning layer proves an unchanged prefix (never from an unverified caller hint). Edits, forks, and unknown predecessors must take the full reconciliation path; duplicate IDs and conflicts must still fail explicitly.
- **Read-only previews never mutate storage state:** previews, dry runs, and validation checks must not bind storage slots, allocate sequences, or leave staged side effects.

## Index design tradeoffs

Indexes speed up reads by adding CPU, dirty pages, storage space, and write-ahead log (WAL) overhead to every write:

- Before adding, widening, or removing an index, identify **every read it serves** and **how frequently its table mutates**.
- Measure representative inserts/updates alongside dependent reads, including absent-key lookups and growing-history tables.
- Watch expiring high-cardinality keys: inverted/GIN/full-text indexes can accumulate bloat over churned identifiers; verify space reuse after deletion and maintenance/vacuum.
- Never drop an index solely because columns overlap without verifying actual rows visited and query plans; conversely, never keep redundant unused indexes without a consumer.
- When projecting JSON fields into indexed columns for fast routing or filtering, update canonical payloads and indexed projections atomically in the same transaction so they can never drift.

## Hot/cold residency and read/write lanes

- **Keep active working sets bounded without losing truth:** separate hot active state (bounded recent tails, live active records, unresolved work) from cold durable history in storage. Evicting a record from RAM changes placement only—it is never permission to delete historical truth or hide records from scoped search, auditing, or restoration.
- **Separate optional read lanes from the authoritative writer lane:** route independent non-locking reads (dashboards, search, history inspection, streaming exports) through dedicated read connections or snapshots so long optional reads do not head-of-line block authoritative writes. Remember that separate connections remove application queue waits, **not** database CPU, I/O, or row-lock contention—keep read transactions short, indexed, and bounded by statement timeouts.
- **Consistent multi-statement snapshots:** whenever a read requires consistency across multiple queries (or merges pending unsaved state with durable rows), use an explicit repeatable-read snapshot and consistent revision token so concurrent commits cannot duplicate or omit rows.
- **Fail cleanly on storage faults:** on permanent storage failure, stop accepting new authoritative writes and expose explicit degraded state rather than silently losing writes or automatically replaying ambiguous transactions. Reconcile uncertain commits against exact operation receipts before retrying.

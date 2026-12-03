# Reliability, persistence, and network lifetimes

This contract owns current-format data validation, state continuation across restarts and restores, atomic capture/restoration, and bounded external network or subprocess lifetimes. Storage compatibility during pre-launch development remains governed solely by the [Pre-launch compatibility policy](../../AGENTS.md#pre-launch-compatibility-policy).

## Current-format validation

Validate untrusted stored records, snapshots, imports, and definitions once at the owning boundary before installation or execution:

- **Require every field consumers depend on:** iterating only over supplied keys cannot detect missing required dimensions or fields. Keep legitimately optional fields optional, but validate every present value against its owning domain and bounds before downstream code reads it.
- **Validate cross-field invariants together:** related deadlines, progress values, status enums, reference targets, and configuration bounds must agree with the admitted definition and phase—individually valid scalars are insufficient.
- **Validate referenced types and capabilities:** an existing target ID is insufficient if its type or schema is incompatible with the consumer (for example a categorical definition bound where a numeric value is required).
- **Reject unusable candidates cleanly:** reject malformed or incompatible candidates before modifying active state, preserving both the active system and the rejected source artifact intact for inspection. Do not silently repair corrupt data or add legacy fallback readers under the pre-launch policy.

## Continuation and identity

When state, active work, or durable operations survive restarts, reconnects, pauses, or snapshot restores:

- **Bidirectional active-work validation:** when active work is represented by both an owning record and child/participant references, validate both directions at load/restore—every child belongs to a valid active owner in a compatible phase, and every owner's list resolves to matching active children. Do not require historical completed records to point only to still-live entities; distinguish active ownership invariants from historical references that may legitimately outlive deleted targets.
- **Separate completed history from active purpose:** completed tasks or historical plans may retain references as audit history; never let a finished record establish live authority or bind a new operation.
- **Durable operation recovery before new admission:** on retry or recovery, resolve the operation's exact identity, principal, scope, and input fingerprint against its recorded outcome before checking new-execution eligibility. Revalidate current disclosure permission after reading a saved receipt; never re-execute a completed operation or revive revoked permissions.
- **Isolate transient operational state from rewindable state:** active sessions, revoked permissions, privacy/erasure ledgers, external billing/spending records, and live transport/input leases live outside rewindable application checkpoints. Restoring an earlier application snapshot must never undo permission revocations, erase privacy deletions, rewind external billing, or let an old tab's in-flight request publish into the replacement timeline.
- **Bind freshness to real meaning:** an incremented global revision does not mean every unrelated relationship is invalid; key invalidation and concurrency checks to the specific semantic dependency being protected.

## Atomic capture and restoration

### Capturing a consistent snapshot

1. Establish a complete authoritative cut at a clean transition boundary (no half-committed transaction or straddling side effects).
2. Read all related parts from one consistent read snapshot or immutable revision—independent reads of “latest” across tables or stores do not form a consistent cut.
3. Serialize from stable immutable data (never serialize a live mutable object graph asynchronously).
4. Stage candidate output to a private temporary location, verify completeness and integrity (byte/row counts and checksum), sync to durable storage, and publish atomically so an interrupted write leaves either the complete previous snapshot or the complete new snapshot—never a partial replacement.

### Restoring as an authority transition

1. Verify authorization and validate the candidate snapshot in isolation (bounding input/decompression sizes and rejecting path traversal or executable payloads).
2. Quiesce live writers, capture a recoverable pre-restore checkpoint of current state if required, and recheck current non-rewindable permissions, privacy/erasure ledgers, and accounting.
3. Fence all in-flight asynchronous work, cursors, and callbacks using a fresh monotonic authority generation/timeline token.
4. Install the replacement state atomically (failing without altering active state if preparation fails, and never exposing a mixed state).
5. Rebuild derived caches and indexes from canonical restored data without replaying creation hooks, side effects, notifications, or paid external calls. Discard abandoned future state so it never leaks into restored views.

## Bounded network lifetimes and resource ownership

Every application-owned outbound HTTP request, SDK call, finite stream, subscription, or child process must use bounded waiting and explicit resource ownership.

### Core distinction

Keep three events strictly separate—never collapse them into one boolean:

1. **Caller wait ended** (deadline expired or caller cancelled).
2. **Local transport/resource stopped** (underlying socket, stream reader, or subprocess physically closed and cleaned up).
3. **Remote outcome known** (server/provider definitively rejected, succeeded, or remains unknown).

A local timeout establishes only (1). It never proves a remote side effect did not happen.

### Non-negotiable lifetime invariants

- **Dual-clock finite budgets:** capture both wall clock and monotonic clock at operation admission (`remaining = min(wallRemaining, monoRemaining)`). Backward wall-clock jumps cannot extend elapsed work; system sleep/suspend pausing monotonic clocks cannot accept wall-expired results. Never let a child phase or retry extend the parent's original budget.
- **Check deadlines before and after awaits:** timers are wakeups, not authority. Check expiry/cancellation before dispatch, after every `await`, before consumer callbacks, and immediately before committing or publishing results. Never adopt a late success after expiry or cancellation.
- **Resolve settlement exactly once:** first terminal cause (`succeeded`, `cancelled`, `deadline_exceeded`, `transport_error`) wins and closes the operation handle so it cannot be reused merely because time remains. Attach rejection handlers to every losing/abandoned promise so unhandled rejections cannot crash the process.
- **One bounded capacity owner per role:** maintain separate finite capacity owners by role (for example interactive API reads, consequential writes, auth, asset downloads, AI provider calls, live subscriptions) created at service bootstrap—never per request—so one stalled subsystem cannot starve critical controls like sign-out or health checks.
- **Abandoned work retains capacity until real closure:** returning a timeout error to the caller does **not** free the capacity slot. Hold the slot until the underlying request, body stream, or subprocess physically closes or settles. Request abort/disposal once (memoized) without awaiting unbounded cleanup in a caller `finally` block. If cleanup fails without closure evidence, quarantine the slot and report degraded capacity rather than leaking unbounded background sockets.
- **Bounded response consumption:** enforce declared and actual decoded byte limits incrementally while streaming chunks without cloning/buffering unbounded bodies or copying quadratically. Handle HTTP 204/205/304 cleanly without fabricating bodies, and preserve exact HTTP status codes for semantic adapters rather than erasing 401/403/429 into generic transport failures.
- **Subscriptions use liveness deadlines:** long-lived streams (SSE/WebSocket) reserve a counted lease with explicit connect and heartbeat/liveness deadlines, per-frame byte limits, serialized frame callbacks (no unbounded callback queue), and status-aware reconnect policy (never spin-retrying permanent 401/403).

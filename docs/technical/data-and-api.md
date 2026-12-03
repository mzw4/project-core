# Data, API, and client contracts

Define resource identities, schemas, and mutation semantics alongside the first user journey. Polished presentation cannot repair ambiguous identity, presence semantics, or concurrency rules later.

## Resource model and stable identities

For each domain resource, explicitly define: stable ID, owning tenant/principal, parent relationships, mutable fields, lifecycle states, revision/version token, creation/update timestamps, deletion/retention behavior, and storage-enforced uniqueness constraints. Separate indexed lifecycle and ownership fields from heterogeneous configuration payloads.

- **Names are display prose, never identity.** Relationships, references, events, receipts, and jobs bind to stable IDs scoped to their owning tenant or workspace—never mutable labels, display names, memory addresses, or UI ordering. Renaming or duplicate names must never break relationships.
- **Keep definition IDs distinct from instance IDs.** A template, schema, or catalog definition ID is never a live runtime instance reference. Never resolve arbitrary display names via fuzzy matching to grant targets or permissions.
- **Composite keys must preserve part boundaries.** When multiple fields jointly identify a record or cache entry (for example tenant + resource kind + source ID), preserve boundaries with nested maps, structured tuples, or an unambiguous canonical encoder. Never concatenate IDs with a delimiter that could appear inside valid IDs; include delimiter-containing values in collision tests.
- **Match the complete owning key on joins and updates.** One source event or entity can legitimately own multiple distinct record kinds or per-recipient projections. Always match the full owning key (including scope, owner, and record kind), never a partial shared source ID alone.
- **Sequence allocation across restores and authored IDs:** when system-generated sequential IDs coexist with user- or seed-authored IDs, probe actual membership and advance the saved counter past colliding suffixes. After restoring an earlier snapshot, retain the high-water floor of already-issued IDs referenced by non-rewindable operational receipts so restored execution never collides with existing operational records.

## Schemas and boundary validation

Use concrete domain types throughout application and API layers. Validate untrusted input at the owning boundary using a runtime schema validator; static types alone validate no incoming JSON, query string, or environment variable. Avoid broad untyped dictionaries, `any`, or unchecked casts that conceal invalid states. Maintain explicit trusted conversions where database rows and public DTOs differ.

Choose one authoritative API schema and generate types or clients where practical rather than maintaining competing handwritten definitions across backend, frontend, SDKs, and docs. Keep internal models internal unless a public consumer needs them.

## Presence is part of the contract

Decide and document presence semantics explicitly for every partial update and filter endpoint:

| Input | Explicit contract decision required |
| --- | --- |
| Omitted field | Inherit, preserve existing value, or apply default |
| `null` | Clear or reset if nullable; otherwise reject explicitly |
| Empty list `[]` | Select none or clear collection |
| Empty string `""` | Reject as invalid, treat as unnamed, or trigger smart naming; state trimming/normalization |
| Provided value | Exact explicit value; validate domain and bounds |

Verify the serialized wire body in every supported client language. Nullable wrappers, generated unions, and default serializers frequently collapse `omitted` versus `null` or `[]`.

## Reads, filtering, and pagination

- **Authorize before returning anything:** enforce principal and tenant authorization before returning records, counts, labels, or nested expansions. An ID is a selector, never authority.
- **Filter before paginating:** bound page size, nested expansions, and server scan work.
- **Stable deterministic ordering:** sort with a unique tie-breaker (such as `(created_at DESC, id DESC)`). Bind opaque cursors to tenant/principal, active filters, sort order, and scope; reject tampered or incompatible cursors explicitly.
- **Reject ambiguous duplicate scalar query parameters.** Keep optional expansions explicit and independently paginated.
- **Safe summaries by default:** return least-privilege summaries to ordinary viewers; restrict sensitive configuration and full permission rules to authorized managers. Prefer persisted summaries for routine UI reads rather than triggering live remote discovery on page load.

## Writes, revisions, and idempotency

- **Optimistic concurrency for shared edits:** use revision tokens (ETags, version integers, or compare-and-swap checks) on concurrently editable settings and documents. Return an explicit conflict/stale response with a safe refresh/reconcile path rather than silently overwriting newer edits.
- **Group revisions coherently:** keep tightly coupled policy fields under one revision; separate unrelated resources to avoid artificial write contention.
- **Idempotency per intended operation:** bind an idempotency key to one exact operation identity, principal, scope, and canonical request fingerprint (normalizing JSON key order). Returning a recorded outcome after a lost response must check current disclosure authority without re-executing; reusing an existing key with different request inputs must fail explicitly.
- **Retry only when safe:** distinguish definitive pre-execution rejection from unknown external outcome. Never automatically retry an uncertain side effect or billable call.
- **Atomic data, revision, and audit:** publish state mutations, revision increments, and required audit/receipt rows inside one database transaction. Enforce uniqueness via database constraints, not only pre-write application checks.
- **Exact numeric representations:** use exact integer minor units or fixed-point/decimal types for money and precise counters; document wire encoding and units explicitly.

## Client data access, drafts, and streaming

- **One shared server-state cache:** centralize typed query descriptors, canonical cache keys (including account, tenant/workspace, filters, and access scope), error normalization, and cross-view invalidation. Avoid ad-hoc per-screen caches.
- **Keep remote snapshots and drafts strictly separate:** maintain distinct state for `remoteSnapshot`, `editableDraft`, `baselineRevision`, `inFlightSaveSnapshot`, and `saveStatus`. The cache is never the editable draft.
  - Background refreshes must never overwrite dirty user text.
  - An older save acknowledgement must never mark a newer draft saved.
  - Show “Saved” only after durable persistence succeeds.
  - Resolve stale-revision conflicts explicitly rather than silently replaying old edits over newer remote data.
  - Clear or re-scope context-bound selections and drafts explicitly when switching accounts or workspaces.
- **Streaming and live updates:** reuse one tested stream parser and reconnect policy. Handle partial frames, split UTF-8 sequences, event cursors, terminal states, explicit cancellation, auth expiry/revocation (stop reconnecting on permanent 401/403), and mid-body disconnects. Preserve user selection, scroll position, and drafts during live refresh; reconcile missed events through a bounded catch-up mechanism.

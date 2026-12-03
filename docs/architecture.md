# System architecture

**Status:** Starter template. Update this file as the application's real packages, services, and data flows are built.

This document is the live **system map of implemented behavior**. It describes what exists in the repository today—not unimplemented targets (which belong in `docs/projects/` or explicitly labeled target sections).

For universal architectural principles, boundary decision criteria, complete-operation authorization, and intentional v1 specificity, see [Architecture principles](technical/architecture-principles.md).

## Layer ownership

Document the actual modules, packages, or services in this repository and their strict dependency direction. These are ownership boundaries, not a requirement to split code into many packages or microservices prematurely.

| Layer / module | Path | Owns | Must not own |
| --- | --- | --- | --- |
| Presentation / UI | `[path]` | Presentation, interaction, local draft state, accessible views | Durable authority, authorization decisions, direct persistence |
| Transport / API | `[path]` | Authentication context, boundary validation, protocol mapping | Duplicated business policy per route |
| Application services | `[path]` | Use cases, authorization orchestration, transaction boundaries | Unstructured vendor payloads leaking across callers |
| Domain / core policy | `[path]` | Decisions, invariants, deterministic transitions, lifecycle rules | Framework request types, UI branding, raw I/O |
| Persistence / storage | `[path]` | Stored models, constraints, transactions, queries | UI formatting or silent compatibility conversions |
| External adapters | `[path]` | Vendor serialization, external IDs, bounded lifetimes, normalized outcomes | Independent copies of billing, access, or domain policy |
| Public client / SDK | `[path]` | Public wire contract, typed helpers, cancellation/retry semantics | Direct database access or unvalidated private fields |

## Primary request and data flow

Document the authoritative flow for core operations once implemented:

`caller input → boundary validation & auth → single semantic mutation owner → dependent updates & invalidation → atomic persistence → authorized projection`

## Key runtime invariants

List the non-negotiable invariants enforced by code and deterministic checks (link to their owning contracts and tests/linters):

- **Single mutation owner:** `[link to owning modules]`
- **Authorization and privacy boundaries:** `[link to auth/tenant checks]`
- **Persistence and recovery guarantees:** `[link to reliability/storage contracts]`
- **External service and spending boundaries:** `[link to adapter/network contracts]`

## Related technical contracts

- [Architecture principles](technical/architecture-principles.md)
- [Data, API, and client contracts](technical/data-and-api.md)
- [Reliability, persistence, and network lifetimes](technical/reliability-and-persistence.md)
- [Security and agent trust](technical/security-and-agent-trust.md)
- [Performance contracts](performance/README.md)

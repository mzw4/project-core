# [Feature name] — technical design

| Status      | Current progress                                        | Last updated |
| ----------- | ------------------------------------------------------- | ------------ |
| Not started | Technical design drafted; implementation not started.   | YYYY-MM-DD   |

The feature specification owns end-user behavior. This document owns implementation boundaries, contracts, invariants, scaling, and consequential tradeoffs.

## Flow and ownership

| Stage | Module / path | Sole responsibility |
| --- | --- | --- |
| Entry / transport | `[route / control / CLI]` | `[boundary validation and auth context]` |
| Application service | `[service]` | `[orchestration, complete-operation authorization]` |
| Domain / semantic owner | `[module]` | `[state transitions, invariants, lifecycle]` |
| Persistence | `[schema / repository]` | `[atomic writes, constraints, indexed queries]` |
| External adapter | `[adapter, if any]` | `[bounded network lifetime, normalized outcomes]` |
| Presentation / client | `[component / view]` | `[truthful states, drafts, refresh]` |

## Boundary decision

Answer the [eight boundary questions](../technical/architecture-principles.md#a-repeatable-boundary-decision) concisely: replaceable policy vs. core mechanism, existing mechanisms reused, missing primitives, read/write permissions, triggers and work bounds, full lifecycle, consumer surfaces, and contrasting verification case.

## Data models, identities, and contracts

[Stable IDs, composite keys, schemas, presence semantics (`omitted`, `null`, `""`, `[]`), public DTOs, and current-format validation under `AGENTS.md#pre-launch-compatibility-policy`.]

## Invariants and mutation sequence

- **Authorization and privacy:** `[complete-operation checks, grant capture, commit revalidation]`
- **Concurrency and idempotency:** `[revision tokens, lock order, operation receipt identity]`
- **Mutation sequence:** `[preparation outside locks → atomic transaction → invalidation → projection]`

## Failure and recovery

| Failure point | Durable state | Safe retry? | Recovery path |
| --- | --- | --- | --- |
| `[before commit]` | `[unchanged]` | `[yes]` | `[action]` |
| `[uncertain external call]` | `[recorded uncertain receipt]` | `[reconcile first]` | `[action]` |
| `[after commit / refresh failed]` | `[committed]` | `[read receipt]` | `[action]` |

## Performance, scaling, and limits

[Growing dimensions, `caller × candidates × work`, indexes and query plans, cache keys and invalidation, bounded queues/lifetimes. Record limits and unbounded dimensions in `docs/limits/<topic>.md`.]

## Extension seams and intentional v1 specificity

[What is fixed in v1, where it is localized, intended seam, and concrete trigger for extraction.]

## Pre-mortem and open decisions

- **Top structural failure modes:** `[assume this fails in production or under hostile input — what breaks and how is it prevented?]`
- **Open decisions:** `[unresolved choices, or None]`

## Verification plan

[Smallest checks proving each claim: unit, integration with disposable persistence, concurrency/failure, UI/accessibility, and any performance comparison.]

## Maintained records

- Implementation: `[link to docs/maintainers/<topic>.md]`
- Limits and constraints: `[link to docs/limits/<topic>.md]`
- Related feature spec: `[link to docs/projects/<project>-feature-spec.md or docs/features/<topic>.md]`

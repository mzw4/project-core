# Current technical contracts

Use the [architecture map](../architecture.md) to locate implemented system modules; read only the specific contract that applies to your change. Accepted-but-undelivered targets must always be labeled explicitly inside their owning document. New independent contracts use `docs/technical/<topic>.md`.

| Mechanism / domain | Canonical contract | Scope |
| --- | --- | --- |
| Design principles, boundaries, authorization, history, v1 specificity, interfaces, durability, portability | [Architecture principles](architecture-principles.md) | Core |
| Resource models, stable IDs, composite keys, presence semantics, reads/writes, drafts, streaming | [Data, API, and client contracts](data-and-api.md) | Core |
| Current-format validation, continuation invariants, atomic capture/restore, bounded network lifetimes | [Reliability and persistence](reliability-and-persistence.md) | Core |
| Trust planes, prompt-injection defense, secret hygiene, deterministic boundary enforcement | [Security and agent trust](security-and-agent-trust.md) | Core |
| Runtime cost, caching, scheduling, storage execution, benchmarking | [Performance contracts](../performance/README.md) | Core |
| Design system, interactions, user-facing language, frontend implementation | [UI/UX handbook](../ui-ux/README.md) | Frontend / UI |
| Documentation lifecycle and agent guidance | [Documentation system](../documentation-system.md), [agent guidance](../../.agents/README.md) | Repository |

[Current features](../features/README.md) · [Maintainer work](../maintainers/README.md) · [Documentation map](../README.md)

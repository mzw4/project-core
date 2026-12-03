# Engineering context by affected behavior

For executable design, implementation, review, or diagnosis, identify affected owners and consumers and read only the matching contracts below. Reuse current loaded context. These routes apply to new files and cross-layer callers; they do not authorize implementation or unrelated qualification. Pure questions load only contracts needed to answer them. Prose-only mentions do not trigger executable workflows.

Apply each entry that covers the behavior you are designing, changing, reviewing, or diagnosing. Read a named section once even if multiple entries point to it.

## Architecture, ownership, and boundaries

- **System layout and layer ownership:** read [Architecture](../../docs/architecture.md) for current implemented modules and dependency direction.
- **New features, cross-layer contracts, extension seams, or domain-vs-infrastructure boundaries:** read [Architecture principles](../../docs/technical/architecture-principles.md#a-repeatable-boundary-decision) and [Core design principles](../../docs/technical/architecture-principles.md#core-design-principles). For intentional fixed v1 implementations, follow [Intentional v1 specificity](../../docs/technical/architecture-principles.md#intentional-v1-specificity).
- **Permissions, grants, protected resource transfers, approval dependencies, or multi-phase authorization:** read [Complete-operation authorization](../../docs/technical/architecture-principles.md#complete-operation-authorization) before planning, implementing, or reviewing those paths in any layer.
- **Authoritative events, audit trails, receipts, history, or bug-fix root-cause analysis:** read [Preserve precise history and solve the general cause](../../docs/technical/architecture-principles.md#preserve-precise-history-and-solve-the-general-cause).

## Data, APIs, and identity

- **Resource models, stable IDs, composite keys, API schemas, presence semantics (omitted/`null`/empty), pagination, revision-aware writes, idempotency, client drafts, or streaming:** read the matching sections of [Data, API, and client contracts](../../docs/technical/data-and-api.md) before designing, implementing, or reviewing producers or consumers in any layer, including new files. Display-only labels and exact lookup by an unchanged single ID do not trigger this route.

## Reliability, persistence, and network lifetimes

- **Persisted records, schemas, codecs, restoration, or current-format validators:** read [Current-format validation](../../docs/technical/reliability-and-persistence.md#current-format-validation) and apply the [Pre-launch compatibility policy](../../AGENTS.md#pre-launch-compatibility-policy).
- **State lifecycles, timed work, cancellation, work outliving its caller, bidirectional active-work invariants, durable operation/receipt recovery, or save/restore transitions:** read [Continuation and identity](../../docs/technical/reliability-and-persistence.md#continuation-and-identity) and [Atomic capture and restoration](../../docs/technical/reliability-and-persistence.md#atomic-capture-and-restoration) even when the storage schema is unchanged.
- **Application-owned outbound HTTP, SDK calls, streaming responses, subscriptions, or remote/child processes:** read [Bounded network lifetimes and resource ownership](../../docs/technical/reliability-and-persistence.md#bounded-network-lifetimes-and-resource-ownership) before adding, changing, or reviewing network or subprocess callers. Local computation and prose mentions do not trigger this route.

## Security and trust boundaries

- **Trust boundaries, untrusted inputs, secrets, prompt-injection defense, agent tools, or deterministic boundary checks:** read [Security and agent trust](../../docs/technical/security-and-agent-trust.md).

## Performance and user interfaces

- **All executable behavior and runtime data flow (including ordinary features, tooling, and new files):** read the short [Performance core](../skills/performance/SKILL.md), then only its applicable detailed chapters under `docs/performance/`.
- **UI/UX design, frontend components, styling, accessibility, or client state:** read [UI/UX essentials](ui-ux.md), then only matching chapters under `docs/ui-ux/`.
- **Any visible or spoken user-facing wording:** read [User-facing language](user-facing-language.md).

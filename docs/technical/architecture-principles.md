# Architecture principles

Prefer a modular application with clear ownership over a collection of services or a speculative plugin framework. Extract boundaries through real working features, and add distributed infrastructure only when a demonstrated operational constraint justifies its coordination cost.

## Core design principles

These twelve principles guide system design, feature design, and code review across every layer:

| Principle | Required architectural consequence |
| --- | --- |
| **P01 — Protect integrity, not one policy** | Keep authorization, valid identities, commit/receipt semantics, privacy, and financial accounting non-negotiable; keep replaceable domain rules separate from core infrastructure. |
| **P02 — Separate mechanism, policy, and content** | Put reusable operations behind narrow interfaces; keep domain-specific rules in policy modules; keep editable variations in structured definitions or configuration. |
| **P03 — Build a complete vertical slice** | Prove one real end-user interaction through validation, authorization, domain behavior, persistence, UI/API output, and failure recovery before generalizing neighboring systems. |
| **P04 — One semantic owner** | Every state entity, policy rule, active workflow, or shared calculation has one authoritative owner. Other layers invoke typed operations or consume read-only projections—never a second writable copy. |
| **P05 — Compose meanings, not matching names** | Reuse explicit interfaces, units, roles, and invariants. Similar field names or code structure do not establish shared meaning; do not merge unrelated workflows solely because they share lines of code. |
| **P06 — Evidence, proposals, and committed effects differ** | Raw input, derived interpretation, proposed action, advisory preview, and committed mutation cannot substitute for one another. |
| **P07 — No ambient authority** | Every caller, extension, or worker receives only explicitly granted inputs and operations; capability in one domain never implies host, filesystem, credential, or billing privileges. |
| **P08 — Dependencies and work bounds are part of behavior** | Declare what invalidates cached/derived results, when work triggers, and what bounds its cost. Never build extensibility on unbounded polling or unmeasured callbacks. |
| **P09 — Lifecycle is part of a feature** | Creation, active execution, cancellation, concurrent updates, replacement, removal, persistence, restoration, and failure must all have explicit outcomes. |
| **P10 — Inspectable artifacts remain the source of truth** | UI forms, chat assistants, and CLIs are views over the same validated, versioned, inspectable contract—never separate hidden rule authorities. |
| **P11 — Make specificity explicit and local** | A deliberately fixed v1 implementation is acceptable when localized behind an explicit seam with its limit and expansion trigger documented. |
| **P12 — Prove generality with a materially different case** | When changing a reusable mechanism or claiming generality across cases, verify a second case with materially different constraints, cardinality, or lifecycle—not merely a renamed copy. |

## A repeatable boundary decision

Answer these eight questions in every new feature technical design and substantial code review:

1. **Could a coherent domain variant or future tenant behave differently?** If yes, localize the choice behind a policy or configuration boundary rather than scattering it through infrastructure.
2. **Can existing supported mechanisms express it?** Prefer composition or configuration over adding special-case branches for one named item or caller.
3. **What computation or capability is genuinely missing?** Add a narrow, reviewed primitive only when existing interfaces cannot express the needed work.
4. **What may it read and mutate?** Distinguish public data, tenant/user-private data, security grants, derived views, and authoritative mutations.
5. **What triggers it and how does its work scale?** Identify dependencies, execution phase, deadlines, failure behavior, and maximum work (or growth dimensions under [limits tracking](../limits/README.md)).
6. **How does it enter, update, and leave a live system?** Define initialization, active-work compatibility, cancellation, deletion, and persistence/restoration treatment.
7. **Does it work through ordinary user and operator surfaces?** Trace every producer and consumer (menus, APIs, previews, search, help, errors, logs), not only storage.
8. **What demonstrates the contract?** Exercise the normal caller, a meaningful failure case, and—when changing a reusable rule—a materially different contrasting example.

Keep closed runtime discriminants (permission scopes, admission outcomes, failure kinds) closed and strictly validated. Replacing every typed enum with arbitrary strings is not extensibility.

## Complete-operation authorization

Resolve permissions against the **complete current operation**: initiating principal, target resource and parent scope, consumed inputs, dependent resources, released outputs, and every recipient of a shared record. Access to one participant never authorizes mutating another participant's private context. Visibility or custody never implies edit or deletion authority.

- **Capture authority before mutation, revalidate at commit:** record qualifying grant identities and revisions before state changes alter the relationships used to establish permission. Revalidate mutable authority at every real commit after elapsed or asynchronous work; do not rediscover authorization from already-mutated state. Restoration never revives revoked rights.
- **Bind approvals to all effective inputs:** an explicit user or operator approval must bind every trusted input that changes behavior, authority, or real cost (including resolved defaults and configuration overrides). Recheck dependency revisions before commit; private inputs stay server-side.
- **Keep management, preview, admission, and dispatch distinct:** management checks current role/ownership; preview is advisory and uses the same policy owner as admission; admission captures exact identity and maximum authority; dispatch intersects that maximum with current live authority and readiness so later grants never silently expand an in-flight operation.

## Preserve precise history and solve the general cause

Supply the complete committed occurrence (exact identities, attribution, timestamps, quantities, units, before/after values after clamping or partial execution, and actual terminal cause) to the recording owner **before** cloning, persisting, or distributing projections. Mutating an object after publication cannot fix already-retained history.

- **Distinguish causes truthfully:** keep deliberate user cancellation or refusal distinct from timeout expiry, permission revocation, or automatic invalidation. Never collapse distinct endings into one misleading label.
- **Separate authoritative facts from scoped projections:** summaries and compact displays are derived views with explicit coverage, never the sole surviving record of authoritative outcomes or accounting.
- **Check independent lifecycles separately:** starting work, continuing committed effects, resource presence, and eligibility to receive future updates can have different lifetimes. A retained historical reference never grants fresh access or revives a retired participant.
- **Fix root causes at the owner:** when a case fails, trace the full producer-to-consumer path before adding a local branch or duplicate state. Repair the missing invariant or contract at its owning layer and test a meaningful failure case.

## Good interfaces and avoiding overengineering

Design narrow, task-oriented interfaces:

- Express product operations, not a mechanical mirror of a vendor SDK.
- Use concrete inputs, discriminated outcomes, explicit cancellation, and documented error semantics.
- Keep application IDs stable; isolate external vendor IDs and adapter versions behind the boundary.
- Expose real capability differences rather than forcing implementations into a false lowest-common-denominator promise.
- Make clocks, networks, storage, and subprocesses injectable so real implementations and deterministic fixtures share the same boundary.

Evaluate any proposed extraction, service split, cache, queue, or framework with four questions:

1. Which present duplication, trust boundary, or repeated change does it solve?
2. Who calls it today, and what exact invariant does it own?
3. What complexity, latency, or coupling does it introduce?
4. What concrete evidence shows the simpler direct approach is insufficient?

An interface for security, persistence, or an external service can be justified with one implementation. A wrapper around a trivial local function solely for hypothetical replacement is not.

## Intentional v1 specificity

A deliberately fixed v1 implementation is preferable to premature placeholder frameworks when:

1. It satisfies a real current requirement while respecting authority, privacy, and persistence boundaries.
2. The fixed assumption stays localized in its owning module rather than leaking into unrelated transport, UI, or storage code.
3. The owning design states **what is fixed now**, **the intended replaceable boundary**, **the concrete trigger for extraction**, and **the owning tracker**.
4. A concise code comment at the seam explains the current limit and links the canonical design heading.

## Slow work, publication, and durable operations

For slow external or storage work (files, Git, object storage, remote APIs):

1. Read and authorize the starting state.
2. Prepare expensive immutable output outside long-held database locks where feasible.
3. Protect prepared artifacts from premature cleanup until publication or expiry.
4. In a short atomic transaction, recheck current authority and expected revision, then publish references and audit records together.
5. Reclaim unreferenced preparation safely; report conflicts without overwriting newer work.

For operations that must outlive a single HTTP request, tab, or worker process:

- Persist operation identity, accepted inputs, state, and recovery identity **before** external dispatch.
- Keep acceptance, execution, persistence, synchronization, and notification outcomes distinct wherever they can fail independently.
- Preserve external execution identities across uncertain acknowledgements; never automatically restart side effects merely because an orchestrator crashed or timed out.

## Portability is a procedure

Specify explicitly what can move across environments or providers: application IDs, core data, files, history, credentials, active operations, and vendor-native session state each have different portability limits. An adapter interface does not make provider tokens exportable or native states interchangeable.

Record significant architectural decisions using the [decision-record template](../templates/decision-record.md), including concrete tradeoffs and revisit triggers.

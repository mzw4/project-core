# Select important work and make it implementable

Use this reference when discovering, prioritizing, expanding, or specifying a batch of parallel assignments. For an already adequate plan, inspect only what is needed to confirm it still supports the handoff.

## Establish the current project picture

Start with the [maintainer index](../../../../docs/maintainers/README.md), [TODO](../../../../docs/maintainers/TODO.md), [Improvements](../../../../docs/maintainers/improvements.md), and relevant project designs. Follow links to owning specifications, [Architecture](../../../../docs/architecture.md), and verification evidence. Do not read archives or unrelated research indiscriminately.

For each serious candidate, verify:

- What an end user, operator, or maintainer cannot reliably do today, and why fixing it matters now.
- Existing task IDs, requirements, status, dependencies, and exit criteria across all overlapping trackers.
- What current source code and recent commits actually implement—never trust a stale checkbox or historical report without inspecting code. Distinguish confirmed defects, missing features, hypotheses, and unmeasured performance.
- Active branches or worktrees touching the same area (inspect read-only without modifying them) to avoid duplicate implementation.
- Whether the underlying component is a durable foundation or scheduled for replacement, so effort is not wasted on throwaway work.

Include exact source entrypoints and design section references to shorten worker discovery, without freezing prompts to an obsolete commit hash.

## Four discovery lenses (never quotas)

These areas help surface candidates; developer focus and actual highest impact govern selection:

1. **Bugs in durable systems:** confirmed failures in authorization, privacy, data integrity, accounting, persistence, concurrency, or core user journeys. State trigger, actual behavior, expected behavior, and whether confirmed by reproduction or static trace.
2. **Core architecture, boundaries, and limits:** misplaced domain policy inside generic infrastructure, duplicate writable authorities, missing extension seams, or reachable unbounded growth paths in [limits](../../../../docs/limits/README.md) and [limits audit](../../../../docs/maintainers/limits-audit.md). Distinguish bounded per-request work with continuation from unbounded growth that threatens stability.
3. **High-value user capabilities:** complete end-to-end vertical slices delivering real user value—trigger, preconditions, interaction, persisted effects, and failure recovery—rather than shallow stubs or isolated helpers.
4. **Presentation, usability, and polish:** inspect the actual user task under [UI/UX essentials](../../../rules/ui-ux.md) and matching chapters; address hierarchy, states, accessibility, keyboard flows, layout resilience, and clear user-facing language together.

## Rank candidates and size the batch

Apply [Prioritization](../../prioritize/SKILL.md): rank by severity, end-user value, unlocked dependencies, rework risk, effort, and uncertainty using evidence-backed qualitative reasoning rather than invented numerical scores. State briefly why top deferred alternatives were not selected.

If the requested count exceeds worthwhile independent work within scope, explain the shortfall instead of padding with low-value chores or splitting serial dependencies into fake parallel tasks.

## Divide the work so agents can act independently

**Parallel means independently completable, not merely independently startable.** Once stated pre-launch prerequisites exist on the starting base, each agent must be able to finish 100% of its assignment—implementation, integration, documentation, and required verification—without any sibling assignment in the same batch delivering anything. Both one-way and mutual dependencies violate this rule; knowing a future interface does not make its implementation available.

Group by coherent responsibility rather than arbitrary file counts. **Ambitious assignments are welcome:** if capabilities require interleaved changes or a shared new foundation, put that connected work in one assignment with explicit internal step order. Alternatively, deliver the foundation in an earlier batch and schedule dependent work for the next batch.

Shared files are normal; minimize competing edits to the same semantic concept rather than artificially fragmenting ownership. One assignment owns each new semantic implementation. Siblings may reuse behavior already present on the starting base, never another sibling's new implementation.

Every required dependency must be exactly one of:

- Confirmed implemented and verified on the assignment's starting base.
- Included inside the same assignment with explicit internal order.
- Earlier external work outside this batch, listed explicitly under **Wait before starting** until supplied.

**Mandatory independent-completion test before publishing:** imagine every other agent in this batch never starts. Can this agent still satisfy 100% of its completion criteria from its stated base? Trace implementation, data formats, callers, UI, docs, and verification. If any required step depends on a sibling, regroup the batch or defer the dependent task to a later batch. Never use stubs, duplicated implementations, lowered acceptance, or an unnamed extra integrator to fake a “yes.”

## Complete the task definitions

Use existing adequate specs; create or strengthen missing designs under [Design](../../design/SKILL.md#feature-spec-or-technical-design-requests). Each assignment definition must state or precisely link:

1. **Purpose and priority:** concrete user or system problem, desired outcome, and why now.
2. **Current versus intended behavior:** verified current state, exact target behavior, examples, and limits.
3. **Scope:** included deliverables, explicit exclusions, shared boundaries, and existing task IDs.
4. **Design:** ownership, contracts, units, authority, privacy, error semantics, and persistence/lifecycle.
5. **Implementation map:** ordered steps, key source entrypoints and callers, and exact design headings.
6. **Dependencies:** confirmed base capabilities, internal deliverables, and external pre-launch blockers only.
7. **Completion evidence:** observable success and meaningful failure cases and applicable verification expectations (deferring test/check mechanics to `AGENTS.md`).
8. **Documentation mapping:** exact canonical docs, limits inventories, and overlapping maintainer trackers to reconcile upon delivery.
9. **Estimate and risks:** rough scope/complexity, key uncertainties, and revisit triggers.

Walk one concrete scenario end to end (input → validation → authorization → mutation → persistence → projection/recovery) so the worker has full clarity without needing the originating chat.

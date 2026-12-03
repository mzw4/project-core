---
name: design
description: >-
  Write or scope feature specs and technical designs, design changed contracts or boundaries,
  and manage chat approval-to-implementation transitions; not routine fixes or prose edits.
---

# Design from concrete user behavior

When the developer asks for a prioritized parallel allocation or standalone task prompts, use [create-parallel-tasks](../create-parallel-tasks/SKILL.md). For agents collaborating on an already authorized implementation, coordinate work under the [implementation workflow](../../rules/implementation.md).

Start with concrete end-user or caller scenarios: trigger, starting state, available information, interaction, observable outcome, persistence, and meaningful failure and recovery. Separate the ambitious long-term target from feasible, incremental end-to-end vertical slices. Follow the [root planning requirement](../../../AGENTS.md#plan-before-implementation), scaling detail to consequence and uncertainty.

Compare a proposed feature's complete benefit and burden against the existing user route—including latency, setup, cognitive load, error recovery, and maintenance. Correct mechanical logic does not establish that end users notice, understand, or value a feature; record human-validation gaps separately.

Apply [Resolve developer questions before dependent work](../../../AGENTS.md#resolve-developer-questions-before-dependent-work) to design as well as code: complete independent sections, then obtain the developer's answers before specifying dependent contracts. An open-decisions section records remaining choices; it does not replace asking them or authorize designing around assumed answers.

## Feature-spec or technical-design requests

Honor an explicit request for only one document or for both. When the developer asks for a feature spec or technical design without restricting deliverables, choose by what needs deciding:

- **New capability or distinct product and engineering choices:** create or update a cross-linked pair at `docs/projects/<project>-feature-spec.md` and `docs/projects/<project>-tech-design.md` (using the [feature-spec template](../../../docs/templates/feature-spec.md) and [tech-design template](../../../docs/templates/tech-design.md)). The feature spec defines what end users or callers can do; the technical design defines how the system delivers it.
- **Small change to an established feature:** update its existing owning document when that covers behavior, technical decisions, and verification. Reconcile affected tasks and limits in their existing owners. A request to design a small change does not automatically require a second document.

Follow [Feature documentation](../../../docs/feature-documentation.md) for required content and the **Maintained records** section linking the focused maintainer tracker and feature limits inventory. Keep behavior distinct from mechanism and proposals distinct from implemented behavior; record numerical and behavioral restrictions with rationale, restrictiveness, and removed/no-limit decisions under [limits tracking](../../../docs/limits/README.md).

For each costly qualification or benchmark, distinguish a required pass from a required measurement or exploration. State the workload and what a failed result means; never silently create a capacity promise. At completion, use [contract promotion and completed filing](../../../docs/documentation-system.md#current-contracts-and-completed-projects).

Write development acceptance checks that engineers or agents can execute directly. Keep questions requiring human judgment or live external participants separate from automated completion criteria.

## Architecture and extension boundaries

Read the owning specification and focused tracker for the area being changed. Use the [repeatable boundary decision](../../../docs/technical/architecture-principles.md#a-repeatable-boundary-decision) and [core design principles](../../../docs/technical/architecture-principles.md#core-design-principles) to decide who owns each rule.

Distinguish non-negotiable runtime integrity, reusable mechanisms, replaceable domain policy, and content or configuration. Compose existing operations first; add a narrow trusted primitive only for genuinely missing capability. Generality is not arbitrary stringly-typed schemas, ambient permissions, or executable prose.

Trace ownership, units, permitted reads and writes, authorization, triggers, work bounds, failure modes, and full lifecycle through persistence and restoration. For repeated processes, collection queries, or derived caches, read [Performance](../performance/SKILL.md) during design rather than waiting for a measured slowdown. For high-consequence designs, run a brief pre-mortem ("Assume this design fails in production or under hostile or unexpected inputs; what are the top structural causes?") and address concrete risks before finalizing.

When changing a reusable rule or claiming generality across cases, test the design against a materially different second example (varying cardinality, constraints, or lifecycle—not merely a renamed copy). Localize deliberate v1 specificity under [Intentional v1 specificity](../../../docs/technical/architecture-principles.md#intentional-v1-specificity) rather than building speculative frameworks. Logical modularity does not require extra services, repositories, or plugin engines.

## Approval to implementation

Use [root task authorization](../../../AGENTS.md#task-scope-and-authorization). The developer's chat approval of the discussed implementation plan authorizes starting its approved scope without repeated confirmation. Interpret “looks good” or “yes” strictly in light of what was asked. Honor qualifications such as “phase one only” or “do not implement yet.” A standalone “continue” resumes the current mode: during design it continues design; after implementation is authorized it resumes unfinished implementation. A document-status edit or pull-request comment alone supplies no new chat authorization.

For a design-only request, deliver the selected document or pair, feasible stages, and open choices. Reconcile affected documents, trackers, and navigation under [Documentation](../../rules/documentation.md#reconcile-documentation), closing only satisfied design scope under [project status and completion](../../rules/documentation.md#project-status-and-completion).

Only after executable work is authorized, follow [Implementation](../../rules/implementation.md) and [initial startup](../../../AGENTS.md#work-discipline). Reconcile missing or conflicting requirements and tracker coverage under [project approval and current truth](../../rules/documentation.md#project-approval-and-current-truth), then begin implementation in the same session. Accurate plans need not be copied into multiple owners before coding; planning alone never completes implementation.

Use [Completion and handoff — every task](../../../AGENTS.md#completion-and-handoff--every-task) and [Verification](../../rules/verification.md) through the full agreed scope.

---
name: create-parallel-tasks
description: >-
  Prioritize work from plans, trackers, and code; define independently completable parallel
  assignments and standalone copy/paste prompts, defaulting to five tasks.
---

# Create useful parallel assignments

Define important, implementable assignments that separate agents can each finish completely and independently from their stated starting base, including integration, documentation, and required verification. No assignment may need messages, intermediate commits, or progress from another assignment in the same batch. This skill writes plans and prompts; it does not dispatch agents or implement runtime changes.

Follow [AGENTS.md](../../../AGENTS.md) and [Documentation](../../rules/documentation.md). Those files own workflow, authorization, verification, spending, and completion. Never duplicate or extend repository policies inside generated prompts.

## Interpret the request

- **Default to five assignments.** A developer-specified count overrides five. Return fewer (including none) when useful independent work does not justify the count; explain the shortfall and omit empty artifacts. One assignment may combine several related work items; task IDs are not a headcount.
- **Honor explicit scope constraints:** “focus on” weights selection toward a subject; “only” restricts selection strictly. Explain necessary enabling work outside the focus rather than silently broadening scope.
- **Use supplied constraints and effort assumptions:** if capacity is unspecified, give reasoned effort ranges and assumptions without inventing artificial workweeks or AI speed multipliers.
- **Reuse existing plans:** when updating an existing allocation or producing prompts for an unchanged plan, audit and refine rather than restarting selection or duplicating documents.
- **Resolve consequential questions first:** apply [Resolve developer questions before dependent work](../../../AGENTS.md#resolve-developer-questions-before-dependent-work). Complete independent analysis and definitions, then ask before finalizing dependent contracts or prompts.

## Select and define the work

When choosing or reprioritizing assignments, apply [Prioritization](../prioritize/SKILL.md) first (skip re-prioritizing for a prompts-only handoff of an unchanged plan). Read [planning and task definitions](references/planning.md) whenever selecting, expanding, or specifying assignments. Inspect current trackers, accepted designs, relevant source code, and active branches before deciding what remains.

Consider four search lenses—**established-system bugs**, **core architecture and foundations**, **end-user capabilities**, and **UX/usability and polish**—strictly as discovery lenses, never quotas: any number of assignments, including all of them, may come from one area.

Enforce [independent completion](references/planning.md#divide-the-work-so-agents-can-act-independently): keep tightly coupled work together in one ambitious assignment with explicit internal ordering rather than faking parallelism. Use [Design](../design/SKILL.md#feature-spec-or-technical-design-requests) when missing feature or technical designs need creating or strengthening.

Apply [unfinished-prerequisite planning](../prioritize/SKILL.md#plan-around-unfinished-prerequisites) and the [blocker-only prerequisite format](references/task-prompts.md#make-open-prerequisites-a-start-decision) to distinguish `Ready` from `Wait before starting`. Same-batch dependencies require regrouping, never a partial-start label.

## Name and register the allocation

For a new batch allocation, inspect the [parallel-batch register](../../../docs/projects/parallel-batches.md) and existing batch files, then assign the next unused sequential two-digit number with a descriptive outcome name: `parallel-batch-<NN>-<descriptive-name>`. Apply that same prefix across its project design pair, prompts document, and focused maintainer tracker, and register them in `parallel-batches.md`. Avoid generic names such as “next-tasks” that become ambiguous later.

Preserve the batch number, work-item IDs, and completion evidence when revising an allocation. A new batch number never implies earlier batches are complete.

## Produce the handoff

Read [standalone task prompts](references/task-prompts.md) when drafting copy/paste instructions. Default deliverables are: a prioritized allocation summary, linked task definitions/designs, and one self-contained prompt per assignment.

**Assignments must never communicate with each other or wait for sibling tasks.** Settle shared contracts in planning docs before launch; never instruct workers to message peers, poll branches or shared files, or exchange partial work through the developer. Shared-file merge resolution later is acceptable; requiring another sibling's unfinished implementation to finish is not.

Apply [the prompt branch rule](references/task-prompts.md#name-a-new-branch-in-each-prompt) to edit-authorized prompts. Defer all other Git, verification, review, and spending policy to `AGENTS.md`. Verify count, focus, independent completion, prerequisites, acceptance criteria, and links before publishing, and report any readiness gaps plainly.

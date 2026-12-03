---
name: prioritize
description: >-
  Choose, compare, or reprioritize future project work around high-value user outcomes and
  enabling foundations; not routine execution or continuation of an agreed task.
---

# Choose work by the outcome it earns

Use this workflow when the developer asks what to build next, requests a roadmap or next batch of work, or compares and reorders candidate tasks. Route by conversational intent: “what's next?” can mean product priorities or merely the next step of an already-chosen assignment—only the former invokes prioritization. Ordinary implementation, continuation, or drafting prompts for an unchanged plan does not load this skill.

Honor the developer's stated audience, focus, constraints, and priorities. This workflow recommends work; it grants no implementation, spending, or publication authority. If the developer also authorizes implementation, select within that scope and proceed under [Implementation](../../rules/implementation.md) without asking for approval again. Do not reopen an already-agreed assignment merely because another idea sounds interesting.

Apply [Resolve developer questions before dependent work](../../../AGENTS.md#resolve-developer-questions-before-dependent-work) before finalizing a recommendation that depends on an unanswered choice. Complete independent inspection and comparisons first, then ask clearly with options and tradeoffs.

## Principles for choosing work

1. **Begin with a concrete outcome somebody values.** Name who benefits (end user, operator, developer) and what becomes reliably possible, faster, or safer. Then identify the mechanics required to deliver it. Infrastructure, clever abstractions, or internal cleanup do not justify themselves without a named beneficiary or risk prevented.
2. **Reduce breadth while preserving the core promise.** Deliver the real intended experience in a smaller scope rather than replacing it with a fake demo or hollow stub. One complete, real workflow beats five partial surfaces.
3. **Deliver a complete vertical slice before expanding supporting systems.** Trace how someone starts the task, makes a meaningful choice, reaches a durable result, and recovers from failure. Separate true prerequisites from convenient implementation order. Document order, checklist position, sunk cost, and proximity to recently edited files are never independent reasons for priority.
4. **Make complexity earn its cost.** Compare every proposed addition against a simpler alternative or omission. Added configuration, UI chrome, or architectural layers that mostly increase bookkeeping, latency, or maintenance burden are costs, not automatic value.
5. **Protect reliability, security, privacy, and honest accounting.** Confirmed serious failures in authorization, data integrity, privacy, billing, or core usability legitimately outrank net-new features. Explain the actual failure consequence or affected consumer; neither “infrastructure always comes first” nor “only visible features matter” is a sound rule.
6. **Judge total benefit against total burden.** Count implementation, integration, user setup and comprehension, latency, external API or compute costs, recovery complexity, and ongoing maintenance.
7. **Treat every recommendation as a hypothesis.** Design polish and unit checks do not prove real-world usefulness. Name the biggest uncertainty that could reverse the recommendation and the smallest evidence that would test it. Recommend simplifying, deferring, or dropping an existing proposal when evidence warrants it, without silently rewriting accepted requirements.

## Plan around unfinished prerequisites

Valuable future work may depend on earlier work that is unfinished or unavailable at the assignment's starting commit. Distinguish **priority** from **start readiness**: keep important work visible even when it cannot launch immediately.

For parallel batches, enforce [independent completion](../create-parallel-tasks/references/planning.md#divide-the-work-so-agents-can-act-independently): every assignment in a batch must finish completely without communication, intermediate handoffs, or progress from sibling assignments. Group tightly coupled work into one assignment rather than faking parallelism.

List **Open prerequisites** only for required earlier work outside the batch that must exist on the starting base before launch. Verify each prerequisite against the actual starting branch and commit (check implemented behavior and evidence—a branch name or status label alone is insufficient). Carry open prerequisites into copyable prompts as **Wait before starting** using [the blocker-only format](../create-parallel-tasks/references/task-prompts.md#make-open-prerequisites-a-start-decision). When producing copyable edit-authorized prompts, include [the new-branch instruction](../create-parallel-tasks/references/task-prompts.md#name-a-new-branch-in-each-prompt).

## Apply proportionally

- Inspect only decision-relevant current state through the [maintainer index](../../../docs/maintainers/README.md), [improvements proposals](../../../docs/maintainers/improvements.md), owning designs, code, and recent evidence. Distinguish unapproved proposals, accepted requirements, implemented behavior, and verified outcomes.
- Compare a small credible set of alternatives across user value, urgent defects, and enabling foundations within the developer's focus. Avoid artificial category quotas or invented numerical scoring formulas; prefer clear qualitative reasoning backed by evidence.
- For each serious recommendation, state: **the user outcome or failure addressed, why it matters, the smallest complete delivery, the main burden and tradeoff, why now (over the strongest alternative), and what evidence would change the decision**.
- Match the requested deliverable: a question gets a concise recommendation without creating files; durable priority updates reconcile their owning trackers only when authorized. Recommending **no additional work** is valid when no worthwhile candidate is supported within the requested scope.

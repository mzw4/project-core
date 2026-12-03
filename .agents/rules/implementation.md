# Implement the agreed outcome

Use this workflow when authorized to change product behavior, maintained code or tooling, or data and configuration that affect behavior. Questions, research, prioritization, design-only work, prose-only edits, findings-only review, and history reconciliation stay in their own workflows. A disposable analysis script alone does not change task mode.

## Plan the outcome and evidence

1. **Explore before editing.** Read affected contracts, existing owners, callers, and tests before modifying code. Isolate wide searches with narrow queries or read-only subagents so raw search output does not pollute the working context. Search headings and bounded ranges before opening large reports, narrow truncated output rather than re-dumping files, and never substitute an evidence summary for an owning contract needed to change code.
2. **Define done.** Use the request, prior decisions, affected contracts, and existing evidence. Identify what must work, who uses it, and what observable result demonstrates success. Where it matters, distinguish a required measurement from a required pass: recording a valid capacity or latency result can satisfy a measurement, while a promised threshold must actually pass. Identify any evidence that must come from a human or external service.
3. **Choose the size of the plan.** A small, well-understood fix needs only a short plan in the conversation. Use a written plan for substantial uncertainty, a contract shared across layers, or work likely to span multiple stages or sessions. Reuse the existing project plan or tracker where available. Name the major deliverables and dependencies, then detail the next connected change and its real-caller checks. Revise the plan when a dependency or risk changes. Line counts alone never determine whether to write a durable plan.
4. **Choose the order.** Check an assumption early if being wrong could harm real resources or invalidate substantial dependent work. Otherwise build the connected vertical slice before running expensive checks that cover it. Preserve permissions, privacy, persistence, and committed effects throughout. Use reversible judgment for routine choices and resolve consequential questions with the developer under [Resolve developer questions before dependent work](../../AGENTS.md#resolve-developer-questions-before-dependent-work) before work that depends on them.
5. **Give independent work a clear owner.** Parallelize authorized implementation and verification when work is ready and resources permit. Give each subagent explicit, non-overlapping file ownership and name one person or agent to integrate shared files, generated outputs, and commits. Keep each proposed optimization independently reviewable against the same baseline with shared correctness fixes applied to both.

## Implement through existing owners

Trace changed behavior from its producer through every caller and consumer that uses it, including user-facing views, persisted effects, and work that outlives its originating request. Reuse the module that already owns the rule or operation. Keep domain policy and content out of generic infrastructure. Introduce a shared abstraction only when it expresses shared meaning or a real second consumer.

Keep diffs surgical. Do not mix unrelated refactoring, style cleanups, or formatting sweeps into a bug fix or feature change; split refactoring into its own explicit change unless strictly required to implement the change cleanly through the owning boundary.

Apply the [Performance core](../skills/performance/SKILL.md) before choosing data structures or algorithms. Consider what repeats, what grows, what the caller actually consumes, and what can safely be reused. For an optional investigation, start with the smallest workload that answers the question. Honor agreed workloads and thresholds; discovering the next largest cost does not commit the task to optimizing it.

Apply [No silent fallbacks or verification gaming](../../AGENTS.md#no-silent-fallbacks-or-verification-gaming): fail explicitly when invariants break rather than swallowing errors or substituting synthetic defaults.

### Validate and document at boundaries

Apply the [shared rule for choosing limits](../../docs/limits/README.md#entry-structure) to minimums, maximums, and behavioral restrictions: enforce necessary protective bounds and require a concrete justification for any additional restriction.

Before adding or retaining a runtime check, identify what its consumer needs, a plausible path to an unusable or harmful value, and the consequence the check prevents; without that purpose, omit the check. Validate at the owning boundary and reuse its result—do not repeat checks on trusted internal values unless mutation, elapsed work, or a new trust boundary can invalidate them. Do not reject usable external provider output merely to enforce an irrelevant mathematical convention or repeated metadata: consume the values needed for the task. Keep validation that protects permissions, privacy, current-format storage integrity, spending, executable proposals, and real domain preconditions.

When defining or changing a shared helper whose signature hides substantial work (such as a database query, history scan, network call, or buffer encoding), describe that work in its doc comment, when callers can reuse the result, and who releases retained resources; check whether an earlier stage already prepared what you need before calling it. Comment other non-obvious requirements, tradeoffs, and extension seams beside the code, linking the canonical heading and keeping reasoning and links current as behavior changes.

## Verify and review by impact

Follow [Verification](verification.md#select-checks-for-the-task). Run impact-selected static checks, automated tests, and end-to-end checks through real callers. Prove the intended consumer actually executed; repairing a fixture or test helper does not demonstrate product progress.

Before an expensive run, state its question, finish condition, and prerequisites in the existing plan or a short update. Reuse valid checks and combine expensive checks once the changes they cover are ready. Schedule unrelated work on a separate resource if it would distort a timing measurement. If a run fails, classify whether the product, fixture, or environment failed before repeating it. Preserve failed evidence, spending records, and required behavior.

Inspect the complete affected diff under [Review](../skills/review/SKILL.md). After a fix, review the correction and the evidence it affects. Reopen wider verification or review only when a specific finding, changed dependency, missing required evidence, or explicit request warrants it.

## Resume and finish

For work spanning substantial stages or sessions, maintain one compact current-progress section in the existing tracker or plan: unfinished scope, consequential decisions, next action, evidence links, and owned resources or unresolved spending. On resumption—or after resetting a degraded session to avoid context rot—start from that section and the current diff. A safety commit or fresh context window alone does not require fresh base selection, redundant documentation, full re-review, or repeated verification.

At coherent checkpoints and before handoff, [reconcile affected contracts, tasks, and navigation](documentation.md#reconcile-documentation) and follow [history protections](../skills/rebase/SKILL.md).

### Commit progress and completed work

Handoffs and delegation carry scope, owners, verification limits, shared budget, current diff, and remaining work. Coordinate writes and reread changed shared files before committing; delegation multiplies neither permission nor budget.

Commit locally at coherent work boundaries, before risky operations, and before handoff. If substantial work could be lost, make a clearly labeled safety commit; a safety commit alone triggers no testing, documentation, or delivery checkpoint. After review fixes and required checks, commit all remaining task changes across every checkout used for edits, preserving unrelated working and staged changes and avoiding empty commits. Implementation authorization covers local commits; pushing, merging, or rewriting shared history requires separate authorization. If a mandatory conflict stop or permission limit prevents a commit, report the blocker and unfinished work.

Continue independent authorized work when a dependency is blocked, subject to explicit stopping instructions and mandatory limits. Once the agreed scope and its required checks are complete, report results and link any remaining parent-project scope. [Completion and handoff — every task](../../AGENTS.md#completion-and-handoff--every-task) governs the final report.

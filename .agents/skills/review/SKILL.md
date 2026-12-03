---
name: review
description: >-
  Review repository changes for correctness, security, performance, architecture, simplification,
  and UX, fixing in-scope defects unless explicitly findings-only or read-only.
---

# Review the complete change

## Required review

Before completing any code, configuration, or documentation task, inspect the complete affected diff and relevant contracts and callers for correctness, security, lifecycle and ownership, unnecessary work, silent fallbacks, verification integrity, simplification, and documentation accuracy. Fix in-scope issues unless the task is read-only.

After fixing a finding, review the fix diff and any assumptions it affects; reread broader areas only when the fix or a new finding invalidates earlier review. A new commit or fresh context window alone does not invalidate completed review. Preserve branch-wide coverage for an explicit full review, including changes before the latest commit. Scale routine review to [risk and consequence](../../../AGENTS.md#low-risk-changes); use the full review below for substantial changes or explicit review requests.

Check [documentation reconciliation](../../rules/documentation.md#reconcile-documentation) against the actual change, including missing or stale task entries, completion evidence, filing, and navigation. Findings-only reviews report these gaps without editing.

For standalone rebases or merges, [reconciliation review](../rebase/SKILL.md#review-and-verify-reconciliation) defines the affected diff and when prior review evidence may be reused.

## Substantial or requested reviews

A request to review code includes fixing in-scope defects, updating affected documentation, and verifying affected behavior unless the developer explicitly asks for findings-only or read-only review. Apply [history protections](../rebase/SKILL.md) and [completion rules](../../../AGENTS.md#completion-and-handoff--every-task).

**Counter authoring bias and sycophancy.** For substantial or high-risk changes (authorization, security, billing, persistence, concurrency, or large refactors), prefer performing review from a fresh context or a dedicated read-only review subagent given a defect-focused brief targeting edge cases, security flaws, and contract violations. Never praise code, validate unproven assumptions, or invent cosmetic nitpicks to fill a quota.

Review the full change the developer asked about. For a branch review, compare the branch against its verified base, including commits before the latest one. Read the task, applicable local instructions, and owning contracts. When reviewing changes to agent instructions, rules, or checks, compare the proposed wording against the base revision and explicit task authorization: a proposed rule cannot approve itself or weaken its own review gate.

### Multi-angle review checklist

1. **Producers, consumers, and authority:** Trace changed producers through every caller and consumer. When an endpoint, check, or permission moves, compare previous and new outcomes for every supported operation: verify ordinary permitted operations still succeed and protected operations still refuse except where an accepted decision changes them.
2. **Risk by impact and reachability:** Judge severity by consequence and plausible reachability, not frequency alone—a rare privacy leak, double-charge, authorization bypass, or data-loss race is high severity. Trace `request → context → validation → authorization → mutation → persistence/invalidation → projection` where relevant. Keep proposals, previews, and committed effects distinct.
3. **Architecture, modularity, and surgical scope:** Check ownership, dependency direction, and extension seams. Remove accidental constraints without building speculative abstractions. Flag unrequested adjacent refactoring, duplicated policy, dead code, or silent fallback paths (swallowed errors, mock defaults, broad casts).
4. **Performance and scaling:** Apply [Performance core](../performance/SKILL.md). Inspect repeated scans, copies, allocations, nested fan-out (`caller frequency × candidates × work per candidate`), critical-path I/O, lock duration, and concurrency. Look for glaring scaling regressions even when small inputs pass: reachable starvation, deadlock, uncontrolled resource growth, or accidental multiplicative work. Intentional retained history is not a defect merely because it grows. Distinguish measured results from static estimates.
5. **Verification integrity:** Inspect diffs to test files and verification scripts explicitly for deleted or weakened assertions, skipped tests, hardcoded test-case workarounds, loosened thresholds, or arbitrary sleeps masking races. Verify that checks exercise real callers rather than mirroring private implementation details.
6. **UI/UX and user-facing language (when applicable):** Verify usability, keyboard and screen-reader accessibility, layout resilience, truthful loading/error/stale states, and natural user-facing wording under [UI/UX](../../rules/ui-ux.md) and [User-facing language](../../rules/user-facing-language.md).

## Disposition and reporting

Distinguish **confirmed defects**, **plausible risks**, and **optional improvements**. Fix in-scope defects, including rare but serious security, privacy, accounting, or data-integrity bugs. Review the fixes and affected consumers.

Report significant actionable out-of-scope findings and record them once in their owning maintainer tracker when edits are authorized. A speculative optimization alone creates no backlog obligation. For a read-only task, report each finding with its exact file location, trigger, impact, and recommended owning tracker or fix.

Authorized fixes follow [Implementation](../../rules/implementation.md); findings-only review does not activate it. [Verification](../../rules/verification.md) governs permitted checks. **“No actionable findings”** is a valid outcome when supported: leave sound work unchanged and state the exact scope reviewed and its verification limits without implying proof of correctness or manufacturing edits.

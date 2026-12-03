---
name: rebase
description: >-
  Select and refresh the correct development base, reconcile Git branch history safely,
  protect unrelated worktrees and edits, and stop immediately on uncertain conflicts.
---

# Reconcile before continuing

Use this workflow at initial authorized implementation startup and before every requested rebase or merge, including standalone conflict-free operations. Resuming the same task after a pause or context compaction, reviewing the same branch, or answering a status question does not trigger a fresh startup rebase. Revisit only when the target base, task, or working history changes.

Apply [root task authorization](../../../AGENTS.md#task-scope-and-authorization) and synchronize after initial planning, before editing code. Explicit read-only tasks permit inspection only.

A standalone rebase is a narrow reconciliation task, not fresh feature qualification. Before rewriting history, record the old base commit and current branch tip so the resulting patch series can be compared (`git range-diff`) and prior review and verification evidence assessed.

## Keep reconciliation short

Apply these principles to rebases and merges, including synchronization within a larger task:

1. **Define the affected work once.** Identify conflicting behavior, owning modules and callers, valid prior evidence, and the smallest checks needed in a concise conversation checklist. Routine reconciliation should be brief; if substantial adaptation is required, explain the concrete reason early. Speed never overrides history protection or the mandatory conflict stop.
2. **Compare precisely, then resolve.** Use Git's three-way conflict diff, targeted file/function comparisons, and patch-series comparison. Separate mechanical conflicts from semantic behavior changes. Read each affected owner and caller in one bounded pass and retain the decision. Narrow truncated output instead of dumping large files repeatedly.
3. **Reuse valid evidence.** Review reconciliation edits and overlapping upstream behavior rather than re-reviewing the entire feature. Integrate through the agreed semantic owner rather than creating parallel paths so both sides coexist. Do not add unrelated refactors or improvements merely because both branches touched a file.
4. **Choose checks before running them.** Follow [rebase verification](../../rules/verification.md#rebase-verification). Reuse valid prior checks for unchanged contracts. Repeat a check only after a relevant edit or to diagnose its failure.
5. **Reconcile documents without ceremony.** Resolve documentation conflicts and update newly inaccurate contracts or status. Leave accurate plans, reports, and trackers untouched; do not create a merge diary.
6. **Finish at the agreed boundary.** Once the history operation, affected-diff review, and selected checks pass, report refs, consequential resolutions, and verification limits, then stop. Fix failures introduced by reconciliation; report pre-existing baseline failures without expanding reconciliation into unrelated repairs.

## Select the target

Inspect branch and worktree status, remotes, tracking upstream, PR metadata, and uncommitted changes. Select the base strictly in this precedence order:

1. The task's explicitly specified base branch or ref and repository.
2. The current branch's open PR target in its base repository (for a stacked PR, its immediate parent branch, not the repository default).
3. The intended repository remote's verified default branch.

A tracking upstream such as `origin/feature` identifies where the branch pushes and fetches; it does **not** establish the merge target. Never substitute it, assume `origin` in a multi-remote fork setup, or hardcode `main`. If the intended target is ambiguous, ask before rewriting history. If a higher-priority target is known but unavailable, report the blocker rather than silently falling through to a lower-priority target.

Report the selected repository/remote, exact ref, and resolved commit hash, plus why that precedence applies. For a local ref or commit with no remote, say so explicitly and report its resolved commit.

Notify the developer immediately and again in the final handoff for **every** worktree or checkout creation or switch and every branch creation, checkout, or rename, including an unchecked-out new branch or a worktree switch retaining its branch (see [Reporting work](../../../AGENTS.md#reporting-work)). Name absolute paths and branches; identify detached HEAD by commit. Show branch changes as `previous branch → new branch` and checkout changes as `previous path → new path`. Identify which checkout receives edits and whether the main checkout is affected. Worktrees share Git history and branch references.

## Refresh and reconcile safely

Refresh the selected remote ref and verify its resolved commit before using it; a stale remote pointer is not fresh evidence. On the target branch, use a safe fast-forward update (`git merge --ff-only`); on a development branch, rebase onto the verified updated base. If the task explicitly requests a merge, honor that operation instead of substituting a rebase. Reconcile the implementation plan with upstream changes before coding. If network or tooling blocks refresh, report the blocker rather than proceeding as though refresh succeeded.

Preserve unrelated edits and other contributors' commits. Never silently reset, discard, auto-stash, or rewrite a shared branch. Account for all staged, unstaged, and untracked files before any operation that could affect them. Never switch or mutate another task's active worktree. In detached HEAD, confirm the intended destination branch before rewriting history; never invent one merely to proceed. A diverged target branch requires explicit developer-directed reconciliation, never an automatic reset or force rewrite.

When reconciliation touches checked-in seed data, storage formats, or starter definitions, preserve the coherent union of useful checked-in content through current-format definitions under [Pre-launch compatibility policy](../../../AGENTS.md#pre-launch-compatibility-policy).

## Conflict resolution

Resolve certain conflicts from both sides' intent and current authoritative contracts—never blanket `ours`/`theirs`. Inspect non-conflicting neighboring automatic merges for semantic overlap, especially mutation ownership, authorization, privacy, schemas, generated artifacts, receipts, persistence, and task IDs. Regenerate generated files from authored sources using pinned tools rather than hand-merging generated output or lockfiles.

**Mandatory all-work conflict stop.** If any conflict resolution is not 100% certain or requires developer judgment, **stop all work immediately** and preserve the conflicted working state. Before asking for approval, explain each uncertain conflict in plain language:

- affected paths;
- what each side intends;
- the concrete consequences of choosing either side;
- your proposed resolution with rationale (clearly labeled tentative);
- the exact uncertainty or decision needed from the developer.

Do not continue resolving independent conflicts or implementing other tasks while awaiting the answer. Never add features merely to make divergent designs coexist. Report all major resolved conflicts and their rationale in the handoff.

Never force-push a shared branch without explicit authorization; an authorized rewrite uses `--force-with-lease`, never unconditional `--force`.

## Review and verify reconciliation

Compare the pre- and post-rebase patch series (for example with `git range-diff <old-base>..<old-tip> <new-base>..<new-tip>`). Inspect every conflict resolution and upstream semantic overlap, including callers and contracts even when Git applied patches cleanly. For previously reviewed work, this is the affected diff under [Review](../review/SKILL.md); reuse prior evidence where its assumptions still hold. Repeat a full branch review only when reconciliation materially alters the feature, invalidates prior evidence, or the task explicitly requests it.

Select checks under [rebase verification](../../rules/verification.md#rebase-verification). Update only genuinely affected documentation and trackers under [Documentation](../../rules/documentation.md#keep-maintainer-work-synchronized). Report reconciled refs, consequential resolutions, and actual checks or reused evidence, then stop under [Completion and handoff](../../../AGENTS.md#completion-and-handoff--every-task).

---
name: merge-branch
description: >-
  Squash-merge the newest local or origin source branch into a destination, summarize actual
  net changes and provenance, report conflicts, verify reconciliation, and push to origin.
---

# Squash-merge a branch and push

Usage: `merge-branch <source>` or `merge-branch <source> into <destination>`. See [Prepare the destination](#prepare-the-destination) for destination selection. An explicit invocation authorizes the selected squash integration and normal destination push. Reading or editing this skill, or an ordinary merge discussion, never authorizes publication.

Operate on the active repository. Follow [Rebase](../rebase/SKILL.md) for worktree protection and the mandatory all-work conflict stop, and [rebase verification](../../rules/verification.md#rebase-verification) for proportional checks.

## Default path

Keep routine integration concise: select source and destination, perform one incoming and overlap review, resolve certain conflicts, run impact-selected local checks, create one squash commit, and push. Reuse valid source review and verification. Routine merges need no new feature qualification, reports, plans, or diagnostic harnesses. Explain a concrete conflict, introduced failure, or missing prerequisite before expanding this path; a large source diff alone does not require repeating its full feature review or qualification.

## Select the source

Inspect current branches and worktrees, pending Git operations, staged/unstaged/untracked edits, and the `origin` URL. Validate branch names; use exact refs and safe argument quoting. Normalize a supplied `origin/` prefix unless the developer explicitly pins a remote ref or commit hash.

Check both `refs/heads/<source>` and the live branch on `origin`. Query `origin`, then explicitly fetch an existing remote branch into `refs/remotes/origin/<source>` without altering local branches. Never use a deleted branch's stale tracking ref. A network failure is a blocker, never proof of absence.

Compare full tip hashes by ancestry:

- Only one exists: use it. Neither exists: report the missing branch.
- Equal hashes: the same tip exists in both locations.
- Local is an ancestor of `origin`: use `origin`.
- `origin` is an ancestor of local: use local (including committed unpublished work).
- Neither is an ancestor (diverged): report both hashes and their unique commits, then ask which to use. Never pick by dates or commit counts, or combine them without authorization.

Honor an explicitly pinned revision. Freeze the chosen full 40-character hash for both merging and provenance; never commit uncommitted edits from the source worktree. Finish independent inspection before asking about missing source or destination details.

## Prepare the destination

Use the explicit destination when supplied. Otherwise, query `origin` for its advertised `HEAD` and use the local branch matching that freshly verified default branch. Refresh the destination's `origin` ref. Fast-forward a behind local destination (`git merge --ff-only`); retain an ahead local destination; stop for developer-directed reconciliation if local and `origin` diverged. Never reset, rebase shared history, or force-push to make this operation succeed.

Require a clean destination working tree with no in-progress merge, rebase, cherry-pick, or revert. Never discard, auto-stash, or commit unrelated edits. Reuse an authorized destination checkout; never take over another task's active checkout or force one branch into two worktrees. A missing local destination branch may be created from its verified `origin` tip. Never invent a base.

Report the repository, exact source branch/location/hash, and destination/hash before merging. Report every branch or worktree creation, switch, or rename immediately and in the final handoff under [Reporting work](../../../AGENTS.md#reporting-work).

Inspect any earlier unpublished commits already on the local destination: pushing publishes those ancestors too. Ask if unrelated pending commits are not authorized for publication. This procedure does not delete the source branch, modify its checkout, create a PR, or change remote configuration.

## Integrate and resolve

Record the destination's pre-merge commit hash. Review the incoming delta and overlapping destination behavior. Reuse verified prior-import tips and valid evidence; previous squash imports can make Git ancestry misleading.

Run `git merge --squash <frozen-source-hash>`. This prepares one new destination commit without rewriting source history or squashing pre-existing destination commits. Never substitute a normal merge followed by destination history rewriting.

Resolve certain conflicts from both sides' intent and current authoritative contracts. Preserve newer delivered behavior, useful documentation, stable IDs, and truthful acceptance status; regenerate generated files from authored sources using pinned tools. Never use blanket `ours`/`theirs`, inspect neighboring automatic merges for semantic overlap, and reconcile newly stale docs or trackers.

Report affected files, both intentions, the chosen resolution, and rationale. If any conflict resolution is not 100% certain or requires developer input, **stop all work immediately**, preserve the conflicted state, explain alternatives and your tentative recommendation, and await the answer. No unresolved conflict may be committed or pushed.

Review the complete staged diff against the recorded destination and run impact-selected checks under [rebase verification](../../rules/verification.md#rebase-verification). Fix introduced issues; distinguish pre-existing baseline failures, reused evidence, and unrun checks. Do not expand a merge into unrelated refactoring or net-new feature work.

If there are no net changes after squash integration, create no empty commit, do not publish unrelated unpublished local commits for a no-op merge, and report that the content is already integrated.

## Commit the full net change

Format the squash commit message strictly:

- One concise subject line; blank line; 1–10 bullet points (each under 20 words), grouped aggressively, largest impact first.
- Summarize all actual net integration changes against the recorded pre-merge destination, not just the last source commit or abandoned intermediate attempts.
- Include `Completed-tasks: <verified completed task/subtask IDs>` (or `Completed-tasks: None` if no tracked item finished) and, when applicable, `Work-context: <batch/design document and section; topic>` before the provenance footer. Determine completion strictly from actual net integration, owning trackers, and verification evidence—never mark an unfinished parent complete merely because a slice merged.
- After another blank line, include `Squashed-from: <source-branch-name> at <full-40-char-frozen-source-hash>`. Use the chosen source tip, never the destination or result commit hash.
- Printable ASCII with LF newlines. Write a temporary UTF-8 message file, commit with `git commit --file <message-file>`, remove the temporary file, and verify the committed message and provenance.

Verify exactly one new commit above the recorded destination with that commit as its sole parent, the reviewed tree unchanged, and no task edits left uncommitted. Unresolved required checks block completion.

## Push and finish

Push the exact commit using an explicit refspec: `git push origin <summary-commit>:refs/heads/<destination>`. Never push the source branch or rely on an implicit upstream. On push rejection, keep the local commit, fetch and inspect `origin`, and report the needed safe reconciliation; never force-push, reset, or rewrite shared history.

Confirm `origin` contains the summary commit (verify ancestry if the remote advanced concurrently). Report source branch, location, and full hash; destination and result commit; major conflicts and rationale (or explicitly state there were none); checks run and limits; push result; and final status. Then stop.

# Documentation ownership and reconciliation

For an explicitly requested exhaustive documentation, project, and task reconciliation, use [Full Documentation Review](../skills/full-documentation-review/SKILL.md). Routine maintenance does not activate that workflow.

Give each substantive concept one canonical owner. Reuse an existing owner before creating a file; local reminders summarize and link rather than copying contracts or task bodies. When creating, splitting, filing, or reconciling records, read the relevant section of the [documentation system](../../docs/documentation-system.md#homes-and-filing-units). A small edit to an established owner needs no full handbook read. [Navigation](../../docs/README.md) locates current behavior, technical contracts, work, research, evidence, and history; indexes are discovery aids, not required reading lists.

Runtime numerical and behavioral restrictions retain [limits tracking](../../docs/limits/README.md) and same-change reconciliation, including rationale, restrictiveness, and removed/no-limit decisions. Assess [Limits to revisit](../../docs/maintainers/limits-audit.md) without turning every ordinary default into a task. Guidance-only workflow changes use their operational owner and decision history, not a feature limits inventory. New or substantially changed feature specifications and technical designs follow [Feature documentation](../../docs/feature-documentation.md).

## Verification reports

Keep [verification navigation](../../docs/verification/README.md) separate from detailed evidence records. Detailed evidence belongs in bounded question or campaign records under the [documentation system](../../docs/documentation-system.md#growth-rules-that-do-not-require-another-maintenance-programme); one investigation groups meaningful retries. Routine check evidence can stay in a commit message or handoff linked from its tracker when that suffices. Create a dedicated report only for required or useful durable detail, not for every routine check or fixture repair.

Preserve revision and environment, workload, results, material failures, and limits, distinguishing static, unit/fixture, local integrated, native/staging, live provider, and performance evidence. A later pass does not qualify another workload. Current work and unmet acceptance remain in their focused tracker. Settled evidence is filed with context and explicit corrections; current behavior contracts are updated in place. Read historical records only for a relevant question. Never sum overlapping cumulative spending figures into a new total.

Raw logs, traces, profiles, dumps, screenshots, and large binary payloads stay outside Git unless explicitly requested as deliverables (reference external binary assets by exact version or hash manifest). Authored fixtures and reusable test tools are source, not generated output. Report unpublished locations honestly; temporary storage is not a durable archive. Preserve privacy and real financial uncertainty.

## Keep maintainer work synchronized

Before code or design changes, discover relevant work through the [maintainer index](../../docs/maintainers/README.md) and focused trackers. Read affected design owners, decisions, dependencies, and exit criteria; cite their paths and IDs in the handoff. Tasks, dependencies, blockers, and acceptance have one focused owner; use [TODO](../../docs/maintainers/TODO.md) only when no focused tracker applies. Keep unapproved proposals in [Improvements](../../docs/maintainers/improvements.md), separate from committed work.

For edit-authorized work, reconcile affected entries at coherent delivery checkpoints and before handoff in both directions: unfinished accepted requirements and concrete gaps needing follow-through have tracked coverage, and tracked work still accurately describes what remains. Include direct dependents when their prerequisites change; preserve their actual integration and evidence requirements. This is an affected-scope check, not a whole-backlog audit. Findings-only reviews report discrepancies without editing.

If reconciliation finds no gaps or stale records, leave accurate entries unchanged; an empty remaining-work list is valid.

- **Missing work:** reuse or extend a matching entry; create one only for work needing durable follow-through. State the outcome, dependencies, and completion criteria. Before a design handoff, reconcile proposed implementation and verification entries; label unapproved scope as proposed.
- **Satisfied criteria:** check off only the satisfied scope and link evidence. Separate delivered work from remaining implementation or acceptance; do not close an unfinished parent. Apply the design versus delivery distinction below.
- **Still-relevant deferred or blocked work:** keep it open with the actual reason and condition for resuming. Accurate entries need no rewrite.
- **Duplicate, superseded, or no-longer-applicable work:** remove it from active work with a supported reason and replacement link where applicable; preserve unique requirements and repair dependencies. Record its actual disposition rather than a false completion.
- **Regression:** reopen the affected scope and identify what invalidated completion; preserve the earlier evidence's original scope.

A task entry grants no execution authority. Routine edits and speculative improvements need no new task; significant actionable out-of-scope findings belong once in their owner. Age, low priority, or unavailable verification does not make accepted work obsolete. Retiring an accepted requirement needs evidence that its purpose is satisfied elsewhere or no longer applies, or an authorized scope decision; do not silently cancel it for convenience. Keep IDs stable and file closed entries under the [tracker filing rules](../../docs/documentation-system.md#growth-rules-that-do-not-require-another-maintenance-programme).

For assignments expected to span substantial stages or sessions, retain one compact current-progress section in the existing tracker or plan: unfinished scope, consequential decisions, next action, applicable evidence, and owned resources or financial uncertainty. Replace stale content; do not create a parallel progress diary.

Accepted policies expected to change over time use [Policies to revisit](../../docs/maintainers/revisitable-policies.md): current policy stays in its canonical owner; the register records why, when, and by whom reconsideration is needed. Reaching a trigger grants no permission to relax the policy.

## Project status and completion

Project feature specifications and technical designs include a compact status table immediately after the title. Supporting evidence and navigation indexes need not duplicate live status.

```markdown
| Status      | Current progress                                                                      | Last updated |
| ----------- | ------------------------------------------------------------------------------------- | ------------ |
| In progress | Implementation is finished; required integration verification remains open in tracker. | YYYY-MM-DD   |
```

Use `Not started`, `In progress`, `Blocked`, or `Completed`. The progress cell is one plain-language sentence, not a task inventory. Any rough percentage must be supported by scope and evidence. Update status and dates only when substantive content, progress, decisions, or acceptance changes. Reconcile affected owners at coherent checkpoints and before handoff; unchanged reviews need no new date. Related documents must agree with the tracker.

Task completion applies to the outcome named by that task. Close a design-only entry when its requested documents, required decisions, and review are complete, linking the design and remaining implementation entries. Required unanswered design questions keep it open. Design completion does not authorize implementation or satisfy delivery criteria. For a feature-delivery project, keep its overall status unfinished and describe design completion in the progress cell. A project scoped solely to design may be marked `Completed` as design, with that scope explicit.

Mark `Completed` only when agreed scope, integration, documentation, review fixes, and required evidence are complete. In the completion change, follow [contract promotion and completed filing](../../docs/documentation-system.md#current-contracts-and-completed-projects): retain discoverable current contracts, file completed project material under `docs/projects/completed/<year>/`, and repair incoming and internal references together. Intermediate checkpoints do not move files; unfinished shared scope and required human acceptance stay active. Reopen only the affected scope; a new expansion need not reopen old work.

## Project approval and current truth

Use [root authorization](../../AGENTS.md#task-scope-and-authorization) and the [design transition](../skills/design/SKILL.md#approval-to-implementation). Before implementation, reconcile missing or conflicting requirements and tracker coverage. Accurate design need not be copied into multiple documents before coding. Reconcile affected owners at coherent delivery checkpoints and before handoff; update consequential decisions or blockers when they change.

Current contracts distinguish implemented behavior, accepted-but-undelivered targets, and unapproved proposals. Project documents own scope and meaningful rationale, linking persistent contracts rather than competing with them. Explain consequential tradeoffs beside the final contract; use Git for editing history. Keep superseded narratives in explicit history; archives are never current authority. Do not reorganize unrelated archives for a local project.

## Lightweight decision history

Record consequential accepted product or contract decisions and major capabilities in the same change using the [decision history](../../docs/documentation-changelog.md). One coherent weekly entry states what changed, why, material tradeoffs, consequences, and links to current owners and work IDs. Distinguish accepted targets, delivery, and evidence. Skip typos, routine status edits, and minor fixes; do not add an entry per editing pass. Current rationale stays beside its contract; history is neither a specification nor another task list. Dates reflect actual decisions; never invent unknown historical dates.

For every bug fix, add a short entry under **Bug fixes** in the [detailed daily changelog](../../docs/documentation-changelog.md#detailed-daily-changelog) in the same change. Record the symptom, the technical fix, and the design or implementation decision that let the bug occur. Group related repairs that share one root cause. Keep the weekly entry high level and link to daily details when relevant.

## Reconcile documentation

Code and observed evidence establish current behavior; accepted requirements establish targets. Explain changed assumptions and reconcile owners without weakening a specification to excuse a defect or treating a proposal as accepted. Unresolved material choices stay in their focused decision owner.

At coherent checkpoints and before handoff, reconcile affected contracts, task dispositions and dependencies, project status, and navigation together. Replace stale descriptions of current behavior in place rather than appending contradictory corrections. Apply [task maintenance](#keep-maintainer-work-synchronized) and the relevant [filing and navigation rules](../../docs/documentation-system.md); new or moved owners must remain discoverable. Preserve unchanged valid content and unrelated archives. Review reconciliation against the actual task and diff, not merely the documents already edited; missing documentation updates are part of the change. Read-only requests report gaps instead.

For conversation capture, extract agreed decisions, requirements, useful examples, constraints, evidence limits, tasks, and open questions into their existing owners without copying transcripts, progress narration, or chains of revisions. Silence means agreement only where explicitly granted for that conversation; it never grants destructive, paid, or permission-changing authority.

Before consolidating or deleting content, preserve unique useful requirements, facts, tasks, questions, criteria, and references. Retain IDs, checkbox state, dependencies, blockers, valid evidence, and exit criteria. Explain authorized consequential changes and tradeoffs without retaining a chain of editing passes.

Review the affected diff for lost meaning, duplicate owners, stale status, and misplaced decisions. For moved paths or headings, search repository-wide (including code comments and copyable prompts) and repair incoming and internal targets and anchors in the same change. Update local code reasoning when behavior changes. Edit affected owners only.

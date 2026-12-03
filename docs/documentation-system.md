# Documentation ownership, navigation, and lifecycle

Read only the section relevant to creating, splitting, filing, or reconciling documents. Known owners can be opened directly; [navigation](README.md) is a discovery aid. The [documentation policy](../.agents/rules/documentation.md) owns preservation, synchronization, and update obligations.

## Homes and filing units

This repository maintains core directory indexes so every record type has an immediate home. Create additional nested topic folders and sub-indexes only when they have real content, never as empty placeholder trees. Existing useful paths remain valid once established.

| Kind | Home and filing unit |
| --- | --- |
| Project terminology | [Glossary](glossary/README.md) groups established terms by subject and links each entry to its canonical source. Full rules, limits, and delivery status stay in their subject owners. |
| Current feature behavior | `docs/features/README.md` indexes maintained owners. New standalone feature owners use `docs/features/<topic>.md` (or `<topic>/README.md` for a multi-file feature). Edit current truth in place. |
| Current technical contracts | `docs/technical/README.md` indexes technical mechanisms and contracts. New independent contracts use `docs/technical/<topic>.md`; `docs/architecture.md` remains the live system map. Combine feature and technical prose when separate files add no value. |
| Performance, UI/UX, limits, product guides | Specialized collections (`docs/performance/`, `docs/ui-ux/`, `docs/limits/`, `docs/product/`) remain authoritative for their domains. Keep current decisions with their owners; separate active research and iterations. |
| Unfinished projects | `docs/projects/README.md` links unfinished project families. Use `docs/projects/<project>-feature-spec.md` and `docs/projects/<project>-tech-design.md` (or `docs/projects/<project>/` for multi-file projects). Create pairs under [Design](../.agents/skills/design/SKILL.md), not for every small task. |
| Completed or withdrawn projects | Completed projects move once at genuine completion to `docs/projects/completed/<year>/`; explicitly cancelled or superseded proposals move to `docs/projects/archive/<year>/`, with all links repaired in the same change. |
| Active tasks, dependencies, open decisions | Focused trackers in `docs/maintainers/<topic>.md`; use `docs/maintainers/TODO.md` only when no focused owner applies. Unapproved proposals live in `docs/maintainers/improvements.md`. Open consequential decisions live in `docs/maintainers/decisions/`. Closed or retired task bodies file under `docs/maintainers/completed/<year>/<topic>.md`, retaining IDs and explicit dispositions. |
| Active research | `docs/research/<topic>/` for active questions and living synthesis; `<topic>/archive/<year>/YYYY-MM-DD-<subject>.md` for settled investigations. Top-level deep platform/economic studies live under `research/<topic>/`. Promote accepted conclusions to their canonical owners; rewrite synthesis rather than appending forever. |
| Verification evidence | Small reports use `docs/verification/<topic>.md`. Growing topics use one short entry point plus `docs/verification/<topic>/<year>/YYYY-MM-DD-<question>.md`. Group meaningful retries of one investigation together; close with an explicit disposition. |
| Benchmarks | `docs/benchmarks/README.md` → topic entry → `<topic>/<year>/YYYY-MM-DD-<question>.md`. One comparison or campaign per record, including variance runs. Current applicable evidence is identified by workload and revision, never merely latest date or fastest sample. |
| Decision history and bug-fix log | `docs/documentation-changelog.md` links weekly decision summaries in `docs/changelog/<year>/YYYY-MM-DD.md` (Monday of that week) and daily detailed technical and bug-fix entries in `docs/changelog/detailed/YYYY-MM-DD.md`. Create dated files only when there is something to record. |
| Historical archive | `archive/` preserves original briefs (`00-source/`), initial requirements (`01-requirements/`), historical research (`02-research/`), early proposals (`03-design-proposals/`), ideation (`04-ideation/`), and retired snapshots (`05-project/`). Archives are never current authority. |
| Scratch and raw output | Task-owned temporary workspace outside Git. Promote accepted decisions, gaps, and required evidence before cleanup. Keep working notes in Git only when active coordination requires them, and retire them at completion. |

Create a dedicated verification or research report only when substantial durable detail must remain retrievable. Otherwise a concise entry in the owning tracker or handoff suffices. These categories are filing choices, not a checklist of documents every task must produce.

Keep executable procedures and tools separate from results. Accepted-but-undelivered capability must always be labeled explicitly as a target, never described as implemented behavior.

## Public and internal audiences

When a project publishes external user or API documentation:

- **Public documentation** leads with the user's outcome, prerequisites, a short working path, expected persisted result, and concrete product limits. Maintain one explicit publication list rather than auto-publishing internal repository files. Keep private account details, maintainer handoffs, internal evidence paths, release chores, and unimplemented claims out of public docs.
- **Derived references:** keep one canonical schema or source per page and regenerate derived API references or clients rather than hand-editing generated copies.

## Current contracts and completed projects

Moving a completed project must never bury the only description of a supported feature. At genuine completion:

1. **Promote current contracts:** identify current user behavior and technical contracts. If the project pair is their only owner, promote the living current specifications to `docs/features/` and `docs/technical/`, removing project-only status and progress history. If established owners already exist, reconcile genuinely missing requirements into them instead.
2. **File project history once:** move remaining project scope, completion record, and historical rationale into `docs/projects/completed/<year>/`, preserving relative structure. Link the promoted current contracts from the filed completion record without creating duplicate copies.
3. **Repair all references together:** update indexes, inbound links, heading anchors, and code comments in the same change, and verify with `node scripts/check-agent-guidance.mjs --all-docs`.

This is one batched completion operation. Reopening a portion of work returns only the affected scope to active tracking; a new feature expansion is new scope, not an automatic reopening of previously delivered work.

## Growth rules that do not require another maintenance programme

**Current documents replace in place; historical records accumulate in bounded dated files.** A new report is justified by a new question, materially different workload or contract, or new campaign after closure—never by another command, failure, safety commit, or elapsed hour.

- **Bounded topic logs:** split independent questions into separate dated records (`YYYY-MM-DD-<subject>.md`) rather than letting one perpetual topic file grow unboundedly. Avoid global sequential numbers that force scanning entire archives.
- **Cohesive splitting:** split a growing contract only along independently read subjects. Never solve a large file by chopping it into chapters that an unchanged route still requires reading in full.
- **Continuous tracker filing:** at coherent checkpoints and before handoff, file closed or retired standalone task bodies into `docs/maintainers/completed/<year>/<topic>.md`, preserving IDs, scope, evidence, and actual disposition (`Completed`, `Superseded`, `Withdrawn`). Keep concise completed subitems inside an open parent only when needed to show remaining scope. Do not let active trackers turn into historical registers.
- **Stable dated evidence paths:** dated verification and benchmark reports stay at their original paths when newer results arrive. Update the short topic index to point to current applicable evidence rather than moving old files back and forth. Explicit corrections state the affected result and reason.

## Indexes are navigation, not required reading lists

Each index states what it contains, when to open it, and where authority lives. List topic families or active entry points with one-line descriptions. Large dated collections link year directories and explain filename patterns (`YYYY-MM-DD.md`) rather than listing every individual file. Never duplicate task tables, live status tables, measurement tables, or full contract prose inside indexes.

When adding, moving, renaming, or reclassifying a document, update the nearest relevant index and repair all inbound links and anchors in the same change.

## Context selection

For implementation, load the accepted task, compact current progress, affected contracts, and matching engineering rules. For review, start from the actual diff and owning contracts. For design or research, load only sources informing the question. Read historical records only when they establish a relevant prior failure, limitation, baseline, or decision.

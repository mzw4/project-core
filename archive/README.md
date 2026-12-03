# Historical planning and research archive

This directory preserves original briefs, initial requirements, historical research snapshots, early design proposals, open ideation, and retired project snapshots.

**Authority rule:** Nothing in `archive/` is current behavioral, architectural, or execution authority. Current contracts live in [docs/features/](../docs/features/README.md) and [docs/technical/](../docs/technical/README.md); active work lives in [docs/maintainers/](../docs/maintainers/README.md) and [docs/projects/](../docs/projects/README.md). Read archive files only when investigating provenance, original user intent, or prior tradeoffs. Do not reorganize unrelated archives during ordinary feature work.

## Archive structure

| Location | Purpose |
| --- | --- |
| [00-source/](00-source/README.md) | Verbatim original briefs, project-owner requests, and major follow-up notes |
| [01-requirements/](01-requirements/README.md) | Initial owner-stated requirements and baseline direction, kept separate from assistant proposals |
| [02-research/](02-research/README.md) | Historical and settled research snapshots with primary sources and evidence limits |
| [03-design-proposals/](03-design-proposals/README.md) | Early or superseded exploratory design proposals (never automatically accepted) |
| [04-ideation/](04-ideation/README.md) | Open brainstorming, optional future directions, and unvalidated hypotheses |
| [05-project/](05-project/README.md) | Historical roadmaps, early MVP records, retired decision logs, and point-in-time status snapshots |

## Maintaining the archive

- Preserve original source requests verbatim; do not rewrite historical records to match later code.
- Keep owner-stated direction distinct from assistant recommendations and unapproved ideas.
- When an archived idea or proposal is later adopted, promote its current contract into `docs/` and link back to historical provenance only where helpful.

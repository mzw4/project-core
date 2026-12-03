---
name: full-documentation-review
description: >-
  Reconcile an explicitly requested full documentation, project, and maintainer backlog review
  against current code, accepted intent, and evidence; not routine documentation maintenance.
---

# Full documentation review

Make the documentation and remaining work describe what the project actually intends and delivers—not merely the newest prose or whatever the code currently happens to do. Use this workflow only for an explicitly requested exhaustive review. Its breadth never authorizes implementing planned features, changing protected policies, treating proposals as approved, or weakening acceptance criteria.

Start with [AGENTS.md](../../../AGENTS.md), applicable scoped instructions, and [Documentation](../../rules/documentation.md). Apply [Rebase](../rebase/SKILL.md), [Review](../review/SKILL.md#required-review), and [Verification](../../rules/verification.md); those remain the policy owners.

## Establish an auditable scope

Identify the requested repository, exact ref and commit, exclusions, and deliverables. For a review of the current checkout, list relevant uncommitted changes. For a claim about a remote branch, refresh and verify that ref first. Create or update a durable review plan when breadth, cross-layer contracts, or semantic risk warrant it.

Inventory the entire agreed scope directly from the repository—not just top-level indexes: root and package docs, feature and technical contracts, active projects, maintainer trackers, limits, glossary, verification reports, benchmarks, and agent guidance. An index can miss a file. Respect explicit archive exclusions; an active document pointing into an excluded archive is a dependency to disclose or inspect narrowly, not proof the archive was audited.

Read every in-scope document completely. Maintain a working coverage record (in task scratch, outside canonical docs) by path and revision, tracking unread ranges, disposition, and evidence links. Search snippets, headings, and filenames locate material; they never establish full-file coverage. Recover any truncated range before marking a file read. Keep **read**, **reconciled**, and **verified** distinct.

## Resolve intent before changing status

For every claim, requirement, or task, distinguish:

- **Current implementation:** established by reading owning source paths and observed evidence.
- **Accepted intended behavior and constraints:** established by authorized canonical owners.
- **Approved unimplemented scope, unapproved proposals, examples, and historical records.**

Recency is evidence of possible supersession, not authority by itself. Trace suspected reversals through rationale, scope, owning contracts, and code. Never rewrite an accepted requirement to excuse a code defect, and never invent an approval for an unresolved choice.

Apply the [repeatable boundary decision](../../../docs/technical/architecture-principles.md#a-repeatable-boundary-decision): verify that core reusable mechanisms, domain policy, and content stay cleanly separated across all layers, and track missing narrow seams rather than duplicating domain rules across callers.

## Reconcile every task and accepted requirement

Read complete task bodies, dependencies, blockers, exit criteria, and linked designs. Trace owning implementations through producers, consumers, failure, cancellation, deletion, and restore paths. Give every open item a supported disposition:

- retain;
- clarify;
- split delivered from remaining scope;
- mark satisfied criteria complete with evidence links;
- reopen a regression;
- consolidate under one existing owner; or
- retire obsolete work with explicit disposition, rationale, and replacement link.

Keep IDs stable; never renumber surviving items for neatness. A partial slice does not close its parent, and an older pass does not qualify a newer implementation.

Perform the reverse check: every accepted unimplemented requirement and concrete confirmed defect needs one focused maintainer owner (falling back to [TODO](../../../docs/maintainers/TODO.md) only when no focused tracker applies). Optional proposals, speculative optimizations, and ordinary defaults belong in [Improvements](../../../docs/maintainers/improvements.md) or limits inventories rather than inflating active tasks.

Apply [Prioritization](../prioritize/SKILL.md) whenever the review changes work selection or ordering, retiring superseded “next milestone” claims while preserving approved constraints.

## Review architecture, performance, and integrity together

Trace behavior end to end: `trigger/input → validation → authorization → single semantic mutation owner → dependent updates & invalidation → persistence → authorized projection`. Check that parallel entrypoints enforce identical rules, that presentation and caches never grant authority, and that no silent fallbacks mask broken invariants.

Apply [Performance core](../performance/SKILL.md) and [Purpose-based validation](../../rules/implementation.md#validate-and-document-at-boundaries): check how work scales with active entities, requests, and retained history; verify cache dependency keys, invalidation, and bounded retention; confirm protective checks exist for permissions, privacy, storage integrity, and spending while removing purposeless assertions. Preserve the sole [Pre-launch compatibility policy](../../../AGENTS.md#pre-launch-compatibility-policy) without copying or weakening it.

When code disagrees with an accepted contract, identify the exact conflict and reach. Fix clearly authorized in-scope defects with proportionate planning and verification; otherwise preserve the contract and track the precise defect.

## Update owners together and verify

Reconcile specifications, architecture maps, trackers, project status tables, limits inventories, decision history, and navigation in the same change. Promote current contracts and file completed projects under [Documentation system](../../../docs/documentation-system.md#current-contracts-and-completed-projects). Search repository-wide (including code comments and prompts) before moving or removing paths, headings, or IDs, repairing all links and anchors together.

Run `node scripts/check-agent-guidance.mjs --all-docs`, changed-file formatting, and any static or runtime checks required by actual edits. Reconcile the final diff against the coverage record, verify no lost meaning or accidental approval shifts, and report concrete changes, major decisions with rationale, evidence, remaining work, and access or verification limits. Completed coverage yielding zero edits is a valid outcome—report it plainly without inventing churn.

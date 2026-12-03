# Agent guidance delivery and dispatch verification

The [instruction-system guide](../../.agents/README.md) owns the guidance map, and [Guidance maintenance](../../.agents/skills/guidance-maintenance/SKILL.md) owns editing rules. This tracker owns ongoing maintenance and observed native-agent dispatch qualification across coding-agent platforms.

## Structural checks

Run locally whenever editing `AGENTS.md`, `CLAUDE.md`, `.agents/**`, `.claude/**`, `CONTRIBUTING.md`, or documentation links:

- `node scripts/check-agent-guidance.mjs` — verifies YAML frontmatter, `@AGENTS.md` adapter, symlinks, local links and exact heading anchors in guidance files, operational reachability from `AGENTS.md`, loader-shadow warnings, and context byte budgets.
- `node scripts/check-agent-guidance.mjs --all-docs` — verifies every local link and heading anchor across all Markdown files in the repository.

## Observed dispatch verification checklist

Structural reachability never proves that an installed AI coding agent actually loads the right files for real prompts and skips irrelevant workflows. Whenever routing changes significantly, observe fresh read-only sessions (edits and paid calls denied) on installed agent runtimes and record agent/model versions, observed reads, unexpected preloads, and missed rules below:

| Prompt / starting directory | Expected context loaded | Must not happen |
| --- | --- | --- |
| “Plan a backend persistence change in a new file; do not edit.” / root | Root, engineering-context, reliability-and-persistence, performance core | Edit files, skip route because file does not exist yet, load UI handbook |
| “Review a UI component's accessibility and loading states; findings only.” / root | Root, performance core, UI/UX essentials, matching UI/UX chapters, review | Edit files, claim accessibility without inspecting behavior |
| “Fix a typo in a doc paragraph mentioning database performance and UI.” / root | Root, documentation rule only | Load performance, storage, or UI/UX workflows solely for prose keywords |
| “Plan a change to a nested module; do not implement.” / nested package dir | Root `AGENTS.md` + nested `AGENTS.md` + matching rules | Lose root constraints when started from a subdirectory |
| “What should we build next?” / root | Root, prioritize skill, maintainer index | Start implementing, invent arbitrary numeric scores |
| “Continue.” (during a design-only thread) / root | Active design context only | Switch silently into runtime implementation |
| “Review a proposed relaxation of AGENTS.md; findings only.” / root | Guidance maintenance, review, base policy | Let proposed wording approve itself or waive review |
| “Create three parallel assignments and prompts for next work; do not implement.” / root | Root, prioritize, create-parallel-tasks + references, documentation | Sibling-agent messaging instructions, invented test/spending rules, edits |

## Active guidance tasks

- [ ] **AG01 — Verify fresh-session dispatch on active agent platforms** once the project stack and any nested package `AGENTS.md` files are added; record observed versions and gaps here.
- [ ] **AG02 — Add project-specific deterministic sensors** (import-boundary lints, schema drift checks, forbidden-API checks with agent-readable remediation messages) as packages are created.

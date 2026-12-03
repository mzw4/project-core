---
name: guidance-maintenance
description: >-
  Edit repository instructions, conditional routing, cross-agent adapters, or the guidance
  checker while preserving exact meaning, selective loading, and deterministic enforcement.
---

# Maintain guidance as code

Read the [instruction-system guide](../../README.md) and affected instructions—not every skill. Assess the concrete work a rule mandates and the representative context it loads, not word count alone. Prefer fixing a conflicting owner over adding an exception. Promote a lesson into shared guidance only for a recurring or high-impact failure class; a one-off bug belongs in its code fix, regression test, and local comment, not a new global rule. Reading a workflow to edit it never authorizes executing that workflow.

## Deterministic enforcement before prose

Before adding a rule to `AGENTS.md` or `.agents/rules/`, ask whether a deterministic tool (formatter, linter, type checker, schema validator, custom AST/import boundary script, or harness hook) can enforce it instead.

- **If a tool can check it reliably:** implement or extend the deterministic check with an **agent-readable failure message** naming the violated invariant, exact file location, concrete remediation action, and owning doc link. Do not duplicate stylistic or formatting rules in Markdown.
- **If judgment or cross-cutting coordination is required:** add the concise principle in the narrowest Markdown owner below. Never treat Markdown prose as a hard security boundary.

## Choose the narrowest owner

- **Root `AGENTS.md`:** universal constraints, verified literal commands, hard boundaries, and top-level conditional routes only. Exclude facts an agent can trivially infer from package manifests or directory trees.
- **Scoped `<dir>/AGENTS.md`:** package- or module-local boundaries, invariants, and targeted routes (see [scoped-agents template](../../../docs/templates/scoped-agents.md)).
- **`.agents/rules/`:** cross-cutting development policies loaded conditionally by task type.
- **`.agents/skills/<name>/SKILL.md`:** reusable multi-step procedures; place heavy detail in `references/` and repeatable checks in `scripts/` so only compact script output enters agent context. Keep native skill entrypoints flat at `.agents/skills/<name>/SKILL.md` for shared discovery.
- **`docs/`:** full specifications, architectural contracts, and optional research.
- **Code comments:** local rationale and non-obvious invariants beside the code they protect.

Keep one canonical body; thin adapters (such as `CLAUDE.md` or `.claude/commands/`) reference it rather than copying prose. Every operational rule or skill needs an explicit conditional route from `AGENTS.md` or an applicable operational parent; optional guides or research notes are not routes.

## Edit with precision and preserve authority

Before broadening a required read, inspect its target for stale commands, obsolete paths, or contradictory authority and reconcile them first. A reachable document that teaches obsolete behavior breaks the routing change.

Use standard YAML frontmatter on every `SKILL.md` with a unique, directory-matched lowercase slug `name` and a crisp, trigger-focused `description` stating when to load and when not to load the skill. Skill descriptions cost discovery context on every session even when bodies stay unloaded; evaluate representative total task context rather than root size alone. Size warnings prompt review for bloat or extraction to conditional references—never blind truncation of essential constraints.

Verify official vendor documentation and actual installed tool versions before adopting external advice. Review third-party skill licenses, scripts, and permissions before vendoring anything; never execute unreviewed remote installers. Separate durable principles from volatile vendor details. Never universalize temporary task directives, one-off consent conventions, or project-specific spending grants.

Preserve unique constraints or explicitly document intentional policy changes. Compare edits against the base revision and explicit task authorization; a proposed rule change cannot waive its own review. Never weaken a rule or check merely to make the current patch pass.

## Verify structure and dispatch

1. Run `node scripts/check-agent-guidance.mjs` (and `node scripts/check-agent-guidance.mjs --all-docs` when documentation links or headings moved) and format changed files.
2. Manually review instruction dependencies for: required versus conditional reads, contradictory modes, accidental preloads, unreachable cycles, and unintended cross-topic loading. The checker validates YAML, symlinks, local targets, heading anchors, and structural reachability—not trigger semantics or agent compliance.
3. When a change alters which instructions an agent should load, observe fresh read-only sessions on the installed development agent runtime across:
   - a matching task from repository root;
   - an unrelated prose-only task mentioning the same keywords (must not trigger executable workflows);
   - a task creating a not-yet-existing file;
   - a matching task started inside a nested package directory.
   Record tool versions, observed reads, and any unobserved startup injection in the handoff or [agent-guidance tracker](../../../docs/maintainers/agent-guidance.md).

# Agent guidance system

[AGENTS.md](../AGENTS.md) is the single entrypoint for people and AI coding agents. It routes by task intent and affected ownership; matching rule and skill bodies are read on demand. No global instruction glob, network setup, or proprietary agent is required.

## Layout and authority

Root instructions hold universal constraints, literal project commands, and top-level routing. `.agents/rules/` is a repository convention for development policy (not a vendor-specific permission-rule format). Nested package `AGENTS.md` files hold local architectural boundaries; `rules/` owns development policy; `skills/*/SKILL.md` owns reusable procedures (with optional `references/`, `scripts/`, and `assets/`). Topic-specific details route through their applicable parent rather than expanding the root. Specifications under `docs/` own behavior; code comments retain local rationale. Research files under `.agents/references/` and `docs/research/` are optional background, never routing prerequisites.

Markdown links resolve relative to the containing document; shell commands run from the repository root unless stated otherwise. A skill read directly still remains governed by root and applicable path instructions.

Follow [root task authorization](../AGENTS.md#task-scope-and-authorization) for task mode and permissions. Nested guidance refines its scope; never fork policy into editor-specific copies.

Use these canonical owners rather than restating their workflows:

- [Root](../AGENTS.md): task mode, authority, trust planes, hard boundaries, pre-launch compatibility policy, completion, and handoff.
- [Implementation](rules/implementation.md): adaptive explore → plan → implement → verify → review → finish workflow for authorized changes.
- [Engineering context](rules/engineering-context.md): conditional technical contract routes by affected behavior.
- [Verification](rules/verification.md): execution locations, risk-based check selection, representative fixtures, rebase verification, and spending ceilings.
- [UI/UX](rules/ui-ux.md): essential interface, accessibility, interaction, and frontend state guardrails routing to detailed handbook chapters.
- [User-facing language](rules/user-facing-language.md): required communication standard for every text an end user may see or hear.
- [Performance](skills/performance/SKILL.md): short cost and design core, then only matching technical chapters.
- [Prioritization](skills/prioritize/SKILL.md): selecting and sequencing future work by end-user value and enabling foundations; loaded for selection, not ordinary execution.
- [Create parallel tasks](skills/create-parallel-tasks/SKILL.md): defining independently completable parallel assignments and standalone copy/paste prompts.
- [Design](skills/design/SKILL.md): feature specifications, technical designs, boundary decisions, and chat approval-to-implementation transitions.
- [Rebase](skills/rebase/SKILL.md): base selection, safe refresh and reconciliation, worktree protections, and the mandatory conflict stop.
- [Merge branch](skills/merge-branch/SKILL.md): explicitly requested newest-source squash integration, source provenance, conflict stop, verification, and destination push.
- [Review](skills/review/SKILL.md): required diff review, substantial multi-angle review, independent defect-focused checks, and finding reports.
- [Root-cause debugging](skills/root-cause-debugging/SKILL.md): diagnosing missing or unexpected system or AI behavior with controlled experiments, then generalizing the fix.
- [Documentation](rules/documentation.md): tracker maintenance, current contracts, project status, decision history, bug-fix logs, and reconciliation.
- [Full documentation review](skills/full-documentation-review/SKILL.md): exhaustive auditable documentation and backlog reconciliation (on explicit request only).
- [Guidance maintenance](skills/guidance-maintenance/SKILL.md): editing instructions, routing, adapters, and mechanical checks safely.

## Cross-agent compatibility

This layout follows the open [AGENTS.md](https://agents.md/) and [Agent Skills](https://agentskills.io/specification) conventions:

- **Codex:** Native `AGENTS.md` and `.agents/skills/`; explicitly read applicable instructions outside the startup root-to-working-directory chain. [`.codex/config.toml`](../.codex/config.toml) raises `project_doc_max_bytes` to 64 KiB (`65536`) for trusted checkouts (default 32 KiB). Existing sessions may need restarting after instruction edits.
- **Claude Code:** `CLAUDE.md` contains only `@AGENTS.md`. The root then directs explicit reads of applicable nested instructions and canonical topic files. Thin slash-command adapters live under `.claude/commands/` and point to canonical skills without copying their bodies.
- **Cursor / OpenCode / Antigravity / other agents:** Native `AGENTS.md` and `.agents/skills/` discovery where supported; plain relative Markdown links remain the universal fallback. Antigravity enforces a fixed 24,000-byte per-file startup cap (`AGENTS.md` stays below that budget, with its opening truncation-recovery rule retained as a safeguard). Do not duplicate rule trees into vendor-specific formats or turn every skill into an always-on mode.

Loading behavior varies by agent version and local user settings. Adding `@` imports for every topic would preload them unconditionally instead of loading on demand. Native skill menus and reliable task routing are separate capabilities; observe actual dispatch when changing routing. Global user settings and local override files (`AGENTS.override.md`, `CLAUDE.local.md`) can alter loading outside the repository checker's view. No Markdown adapter changes tool permissions or creates a security boundary.

## Maintaining and validating the system

Use [Guidance maintenance](skills/guidance-maintenance/SKILL.md) whenever editing instructions, routing, adapters, or the checker. Keep one canonical owner, narrow triggers, deterministic enforcement where feasible, and exact meaning. Put heavy procedural or reference detail behind conditional links and isolate repeatable checks in scripts rather than bloating prompt prose.

Run `node scripts/check-agent-guidance.mjs` (zero external dependencies) to validate:

- Root `AGENTS.md` presence and thin `CLAUDE.md` (`@AGENTS.md`) adapter.
- Standard YAML frontmatter (`name` matching directory slug, unique name, concise `description`) on `.agents/skills/<name>/SKILL.md`.
- Ordinary non-symlink files and in-repository versioned targets.
- Inline relative Markdown links **and exact heading anchors** across guidance and companion files (pass `--all-docs` to validate every Markdown file in the repository).
- Structural reachability of every rule and skill from root or scoped `AGENTS.md` through operational instructions (optional guide or research links cannot rescue an orphan).
- Advisory context byte sizes and loader-shadow warnings (`AGENTS.override.md`, `CLAUDE.local.md`, nested `CLAUDE.md`).

Structural validity is necessary, not sufficient: trigger semantics and actual agent compliance require review and fresh-session dispatch checks under [agent guidance delivery](../docs/maintainers/agent-guidance.md).

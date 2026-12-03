# Project Core

A reusable, stack-agnostic project skeleton for building reliable software with humans and AI coding agents. Copy it into a new repository to start with a portable multi-agent instruction system, a scalable documentation and maintainer hierarchy, generalized engineering and UI/UX contracts, and automated guidance checks.

It contains no application code, brand identity, or inherited product roadmap.

## Starting a new project

1. **Copy this skeleton** into a new directory and initialize Git (`git init`).
2. **Replace starter placeholders and review defaults:**
   - Update the opening summary, literal build/lint/test commands, and package boundaries in [AGENTS.md](AGENTS.md) once your stack exists.
   - Replace or update [LICENSE](LICENSE) and licensing notes in [CONTRIBUTING.md](CONTRIBUTING.md) as needed.
   - Update [bin/setup_worktree.sh](bin/setup_worktree.sh) and [.codex/environments/environment.toml](.codex/environments/environment.toml) with your project name and dependency setup command.
   - Review standing defaults in [docs/maintainers/revisitable-policies.md](docs/maintainers/revisitable-policies.md) (defaults: $10 per-run spending ceiling, pre-launch no-legacy compatibility policy active, risk-based verification active).
3. **Define the product before broad coding:**
   - Fill in [docs/product/product-brief.md](docs/product/product-brief.md) (audience, first useful outcome, core nouns, launch scope, and non-goals).
   - Adapt [docs/product/first-prompt.md](docs/product/first-prompt.md) for your initial agent kickoff.
   - Skim [docs/product/lessons.md](docs/product/lessons.md) to settle high-leverage boundaries early.
4. **Build one complete vertical slice** through validation, authorization, persistence, UI/interface feedback, and recovery. Document implemented modules in [docs/architecture.md](docs/architecture.md) and shipped features in [docs/features/README.md](docs/features/README.md) as they become real.
5. **Validate guidance and documentation links** locally and in CI whenever instructions or docs change:
   ```bash
   node scripts/check-agent-guidance.mjs
   node scripts/check-agent-guidance.mjs --all-docs
   ```

## What is included

### 1. Multi-agent guidance and adapters
- **[AGENTS.md](AGENTS.md):** Single universal entrypoint for humans and AI coding agents (Codex, Claude Code, Cursor, OpenCode, Antigravity). Holds communication standards, task authorization, trust planes, core architectural boundaries, pre-launch compatibility policy, spending/work discipline, and conditional routing to topic rules and skills.
- **[CLAUDE.md](CLAUDE.md), [.claude/commands/](.claude/commands/merge-branch.md), and [.codex/](.codex/config.toml):** Thin tool adapters pointing back to the single canonical instruction set without duplicating rules.
- **[.agents/](.agents/README.md):** Modular, on-demand agent instructions split into:
  - **6 rules (`.agents/rules/`):** implementation workflow, engineering-contract routing, verification and spending controls, documentation maintenance, UI/UX essentials, and user-facing language.
  - **10 skills (`.agents/skills/`):** design, code review, prioritization, parallel task planning, safe rebase, squash-merge, performance core, root-cause debugging, full documentation review, and guidance maintenance.

### 2. Engineering, performance, and UI/UX contracts (`docs/`)
- **Architecture and technical contracts:** [docs/architecture.md](docs/architecture.md) (live system map) and [docs/technical/](docs/technical/README.md) covering architecture principles, data/API/client contracts, reliability/persistence/bounded network lifetimes, and security/prompt-injection trust planes.
- **Performance contracts:** [docs/performance/](docs/performance/README.md) covering preparation and caching, scheduling and backpressure, storage execution and query plans, and matched control-vs-candidate measurement.
- **UI/UX handbook:** [docs/ui-ux/](docs/ui-ux/README.md) covering semantic design-system tokens, interaction and operation feedback states, user-facing language, and frontend implementation with WCAG 2.2 accessibility checks.

### 3. Product kickoff, planning, and repository records
- **Product kickoff:** [docs/product/](docs/product/README.md) (product brief, copyable kickoff prompt, lessons register).
- **Active planning and maintenance:** [docs/projects/](docs/projects/README.md) (in-progress feature specs, technical designs, parallel batches, completed/withdrawn archives) and [docs/maintainers/](docs/maintainers/README.md) (focused trackers, cross-cutting TODO, improvements proposals, revisitable policies, limits audit, open decisions, agent-guidance dispatch checklist, completed task records).
- **Living reference owners:** [docs/features/](docs/features/README.md), [docs/limits/](docs/limits/README.md), [docs/glossary/](docs/glossary/README.md), [docs/verification/](docs/verification/README.md), [docs/benchmarks/](docs/benchmarks/README.md), [docs/documentation-changelog.md](docs/documentation-changelog.md) (weekly decisions and daily root-cause bug-fix logs), [docs/research/](docs/research/README.md) (competitive research guide and agent-workflow sources), and [docs/templates/](docs/templates/README.md) (reusable starter templates).
- **Historical archive and deep studies:** [archive/](archive/README.md) (original briefs, early proposals, ideation, and retired snapshots—never current authority) and [research/](research/README.md) (deep standalone domain, platform, or economic studies—never implementation authority).

### 4. Tooling and contributor scaffolding
- **[scripts/check-agent-guidance.mjs](scripts/check-agent-guidance.mjs):** Zero-dependency validator checking skill YAML frontmatter, `@AGENTS.md` wiring, symlinks, relative Markdown links, exact heading anchors, reachability from `AGENTS.md`, loader-shadow warnings, and context byte budgets.
- **[bin/setup_worktree.sh](bin/setup_worktree.sh):** Portable Git worktree bootstrap script (`--dry-run` supported).
- **[CONTRIBUTING.md](CONTRIBUTING.md), [.github/pull_request_template.md](.github/pull_request_template.md), and [.gitignore](.gitignore):** Baseline contributor workflow, PR checklist, and ignore rules.

## How to interpret this skeleton

- **Rule / Principle:** A broadly reusable operational, architectural, or engineering requirement.
- **Preference:** An editable starting visual or interaction default (for example in [docs/ui-ux/design-system.md](docs/ui-ux/design-system.md)); adapt deliberately for your audience.
- **Template / Proposal:** A starting structure or idea to customize, never approved scope or implemented behavior.

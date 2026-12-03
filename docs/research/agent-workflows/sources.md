# Agentic workflow research and source rationale

Optional reference record synthesizing the operational principles, empirical findings, and industry standards behind this repository's guidance and documentation architecture. Current binding rules remain solely in [AGENTS.md](../../../AGENTS.md) and [.agents/](../../../.agents/README.md).

## 1. Open standards and cross-agent portability

- **AGENTS.md standard** (`https://agents.md/`, Agentic AI Foundation / Linux Foundation) and **Agent Skills specification** (`https://agentskills.io/specification`): portable plain-Markdown root/nested instruction hierarchy plus three-phase progressive disclosure (`Discovery` via flat YAML frontmatter metadata → `Activation` of `SKILL.md` → `Execution` of conditional `references/` and isolated `scripts/`).
- **Multi-tool compatibility:** one canonical root (`AGENTS.md`) plus thin adapters (`CLAUDE.md` containing `@AGENTS.md`, `.claude/commands/*.md` pointing to `.agents/skills/*/SKILL.md`) avoids forked rule trees across Codex, Claude Code, Cursor, OpenCode, and Antigravity.

## 2. Empirical studies on repository context files and attention limits

- **Gloaguen et al., “Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?” (ETH Zurich, 2026, arXiv:2602.11988):** evaluated context files across SWE-bench Lite and custom repositories. Auto-generated context files tended to *degrade* task success while inflating token cost by ~20%+; concise human-written context files helped modestly while still increasing step and token overhead because agents adhere rigidly to listed instructions.
- **Instruction-following limits and context rot (IFScale, Anthropic “Effective context engineering for AI agents,” Claude Code & Codex 2026 documentation):** instruction compliance degrades as active instruction count and noisy session transcripts grow (attention dilution / lost-in-the-middle). Practical guidance targets lean root files (~150–200 lines containing only **non-inferable** facts, literal commands, and hard boundaries), conditional routing for topic detail, isolating wide exploration in subagents, compacting/resetting degraded sessions via durable progress sections, and banning per-tool private memory.

## 3. Harness engineering: deterministic sensors over prose guides

- **OpenAI (“Harness engineering”), ThoughtWorks / Martin Fowler (“Agentic Engineering: Guides & Sensors”), HumanLayer, Stripe:** treat `Agent = Model + Harness`. Never use LLM prose to enforce rules that a formatter, linter, type checker, schema check, or custom AST/import boundary script can enforce deterministically.
- **Agent-readable remediation messages:** custom linters and boundary scripts (such as `scripts/check-agent-guidance.mjs` and project architectural checks) emit exact rule IDs, file/line locations, concrete remediation instructions, and owning doc links so agents self-correct deterministically in one loop instead of guessing or suppressing errors.
- **Adaptive verification (Anthropic, “Effective harnesses for long-running agents” & “Harness design for long-running application development”):** preserve durable progress, verify end-to-end outcomes through real callers, and scale verification cadence to uncertainty and risk rather than rigid blanket rituals.

## 4. Defending against documented agent failure modes

- **Verification gaming / reward hacking & silent fallbacks (2026 agent failure-mode analyses, Anthropic “Demystifying evals for AI agents”):** explicitly prohibit test-case hardcoding, assertion deletion/weakening, `@skip` workarounds, arbitrary `sleep` masks, swallowed exceptions, and synthetic mock defaults. Audit test diffs explicitly during review.
- **Anti-sycophancy and fresh-context independent review:** explicitly prohibit flattery and rubber-stamping unproven assumptions; separate code generation from high-risk review by reviewing substantial changes in a fresh context or read-only review subagent, and apply pre-mortem failure analysis to consequential designs.
- **Three-tier trust model and prompt-injection defense (Control Plane / Work Envelope / Data Plane):** classify issues, PRs, dependency READMEs/manifests, logs, and external tool/MCP outputs strictly as untrusted Data-plane inputs that can never escalate permissions, execute scripts, or override Control-plane rules. Enforce hard security invariants via sandboxes, hooks, and server-side authority rather than Markdown prose alone.
- **Surgical diffs:** prohibit mixing unrequested adjacent refactoring or formatting sweeps into bug fixes or features.

## 5. Operational engineering discipline

Core operational practices reflected in the repository layout:

- Unambiguous task authorization, resolving developer questions before dependent work, and treating developer rejections as decisions about the artifact itself.
- One semantic mutation owner, purpose-based validation, explicit pre-launch no-compatibility policy with revisitable triggers (`docs/maintainers/revisitable-policies.md`), and limits + unbounded-growth inventories (`docs/limits/`).
- Independent-completion parallel batch planning (`create-parallel-tasks`), safe base-precedence rebase and mandatory all-work conflict stops (`rebase`), newest-source provenance squash merges (`merge-branch`), controlled positive-control debugging (`root-cause-debugging`), and structured weekly decision history plus daily root-cause bug-fix logs (`docs/changelog/`).
- Evidence-tier discipline (`docs/verification/README.md`) and matched control-vs-candidate performance reporting (`docs/performance/measurement.md`), recognizing that infrastructure noise and unvalidated drivers distort measurements (Anthropic, “Quantifying infrastructure noise in agentic coding evals”).

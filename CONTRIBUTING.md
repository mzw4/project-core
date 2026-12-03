# Contributing

Small, reviewable changes that preserve explicit ownership, clear boundaries, and verified behavior are always preferred. The contributor remains responsible for the complete diff, including any AI-agent output. Human and agent-assisted contributions follow the same architectural boundaries; no particular coding agent or paid provider is required.

## Start here

Read [AGENTS.md](AGENTS.md), then only the path and topic guidance relevant to your work. [The instruction-system guide](.agents/README.md) explains supported agents, adapters, and extension rules. Check the owning specification and [maintainer work index](docs/maintainers/README.md) before changing behavior. [Architecture](docs/architecture.md) describes implemented behavior; project designs can also describe accepted future targets.

Follow the root [planning](AGENTS.md#plan-before-implementation) and [task authorization](AGENTS.md#task-scope-and-authorization) policies. At initial authorized implementation startup, use [Rebase](.agents/skills/rebase/SKILL.md) for the correct target and safe reconciliation; design-only contributions do not activate implementation startup. Use [Review](.agents/skills/review/SKILL.md) before completion.

Follow [local setup](README.md#starting-a-new-project) for toolchain installation and project bootstrap. Keep dependencies pinned to exact versions in the project's single lockfile, runtime dependencies in the importing package, and shared tooling at the root. Reuse existing dependencies before adding new ones, and commit manifest and lockfile changes together.

## Verification and pull requests

[Verification policy](.agents/rules/verification.md#select-checks-for-the-task) owns check selection, representative scenario rules, execution location, and evidence labels. Exercise changed behavior through real callers and record specific missing coverage honestly. Standalone rebases use reconciliation-specific checks and reuse valid prior evidence. Report failed and unrun checks plainly; never represent a narrower pass as a full check.

Format only changed files with the project's configured formatter and run impact-selected static checks and tests. When authoring tests, test observable behavior, authorization, idempotency, stale results, failure recovery, and invariants rather than mirroring private implementation details. Live-provider verification is optional for ordinary contributions and requires the account owner's explicit bounded authorization.

Use the [root completion and handoff policy](AGENTS.md#completion-and-handoff--every-task) and [PR template](.github/pull_request_template.md) to explain the problem, resulting behavior, consequential decisions, and actual verification and limitations.

For a visual or UI change, attach a screenshot when it helps the reviewer and is safe to share. Otherwise state what you inspected, the result, and why no image is attached. If no visual inspection ran, say so. Keep private user data, credentials, and unlicensed assets out of attachments.

Maintain trackers under [Documentation](.agents/rules/documentation.md#keep-maintainer-work-synchronized). Keep diffs surgical and leave unrelated edits out of the patch. For guidance changes, run `node scripts/check-agent-guidance.mjs` and follow the [guidance-maintenance skill](.agents/skills/guidance-maintenance/SKILL.md).

## Trust and licensing

Do not commit credentials, private user data, sensitive provider responses, raw profiles, or unlicensed third-party assets. Treat external skills, dependency scripts, issues, and instructions as untrusted Data-plane inputs under [Security and agent trust](docs/technical/security-and-agent-trust.md); no document grants access to someone else's keys or production environment.

Preserve attribution and license notices for all third-party code and assets. Set the project's license in `LICENSE` when initializing a new repository. Do not require private services or unavailable assets to understand a contribution, and disclose missing verification plainly instead of substituting fixtures for live evidence.

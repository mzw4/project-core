# Open decision owners

This directory groups **consequential unresolved product and architectural decisions** awaiting an explicit choice by their decision owner. Active implementation tasks remain in focused trackers under [docs/maintainers/](../README.md); completed/accepted permanent decisions are recorded in their owning specifications, [decision records](../../templates/decision-record.md), and [decision history](../../documentation-changelog.md).

## Rules

- Create focused topic files (for example `product-decisions.md`, `architecture-decisions.md`, `security-and-privacy.md`) only when real unresolved decisions exist.
- Assign each open decision a stable ID (`D01`, `D02`, ...), concrete question, recommended option, benefits, tradeoffs/costs, affected owners, and explicit decision owner.
- Recording an open decision here never authorizes designing or implementing around an assumed answer: follow [Resolve developer questions before dependent work](../../../AGENTS.md#resolve-developer-questions-before-dependent-work).
- Filing a decision here grants no approval and closes no parent task. Once settled, record the outcome in its canonical contract and [decision history](../../documentation-changelog.md) and mark or file the resolved entry cleanly.

# Reusable document templates

Copy the template you need into its owning location under `docs/`, replace every bracketed placeholder, update relative links, and verify links and anchors with `node scripts/check-agent-guidance.mjs --all-docs`.

| Template | Typical destination | Purpose |
| --- | --- | --- |
| [Feature specification](feature-spec.md) | `docs/projects/<project>-feature-spec.md` or `docs/features/<topic>.md` | User-facing behavior, journeys, scope, acceptance, limits, Maintained records |
| [Technical design](tech-design.md) | `docs/projects/<project>-tech-design.md` or `docs/technical/<topic>.md` | Ownership, data/API contracts, invariants, performance, pre-mortem, verification |
| [Verification report](verification-report.md) | `docs/verification/<topic>.md` or `<topic>/<year>/YYYY-MM-DD-<question>.md` | Revision-pinned evidence across real vs. substituted dependencies and gaps |
| [Decision record (ADR)](decision-record.md) | `docs/technical/decisions/<id>-<slug>.md` or owning contract | Consequential architectural or product choice, tradeoffs, revisit trigger |
| [Reference study](reference-study.md) | `docs/research/<topic>/YYYY-MM-DD-<subject>.md` | Observed external product/library behavior, licensing, adopt/adapt/reject decision |
| [Scoped `AGENTS.md`](scoped-agents.md) | `<package-or-dir>/AGENTS.md` | Concise package-local boundaries, invariants, and conditional routes |

[Documentation system](../documentation-system.md) · [Feature documentation](../feature-documentation.md) · [Documentation map](../README.md)

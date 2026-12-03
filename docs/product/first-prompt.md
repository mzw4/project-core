# First-prompt seed

Fill in [product-brief.md](product-brief.md) first. Paste and adapt the prompt below when kicking off implementation in a new repository built from this skeleton. Remove any sections that do not apply.

## Copyable kickoff prompt

```text
Build [Project Name], for [primary end user], so they can [concrete outcome].
The first complete journey is: [starting state → user actions → durable result → return/recovery].
Launch includes: [core capabilities]. Exclude: [explicit non-goals].
Success means: [observable end-user result and measurable constraints].
Deployment target: [target]. Required stack/constraints: [constraints or undecided].
External services and paid-execution budget: [services and any override to the $10 standing per-run ceiling].

Follow AGENTS.md and load only the applicable rules and contracts for this task.
Inspect the repository, docs/product/product-brief.md, docs/product/lessons.md,
and any existing code or dependencies before making changes.

Before broad implementation:
- Establish stable domain nouns, immutable IDs, relationships, and lifecycle states
  (registering canonical terms in docs/glossary/README.md).
- Surface consequential unresolved choices with recommendations and tradeoffs; resolve
  routine reversible implementation choices yourself.
- Update AGENTS.md with verified literal stack commands and document real module boundaries
  in docs/architecture.md as they are created.
- When visual exploration is requested, propose one coherent design system and a small
  number of genuinely distinct directions rather than a gallery of cosmetic tweaks.

Build one complete vertical slice end to end before expanding: boundary validation,
server-side authorization, domain policy, atomic persistence, truthful UI/API feedback,
failure recovery, and a working example. Every visible action must work or be explicitly
unavailable with an actionable explanation.

Apply the relevant technical contracts under docs/technical/, docs/performance/, and
(for UI work) .agents/rules/ui-ux.md and .agents/rules/user-facing-language.md. Verify
through real callers using disposable persistence, review the complete diff, reconcile
affected docs and trackers, run `node scripts/check-agent-guidance.mjs --all-docs`, and
report actual results and remaining gaps honestly.
```

## High-leverage decisions to settle upfront

Do not leave these buried in later polish:

- Which top-level domain nouns and scopes are distinct (for example account, organization, project, workspace)?
- What survives a refresh, reconnect, process crash, snapshot restore, or deletion?
- Which operations are optimistic, autosaved, destructive, billable, or externally visible?
- Which UI preferences persist, and at what scope?
- What do omitted, `null`, `""`, and `[]` mean on writes and filters?
- Which external services or integrations exist, and what are their real failure and security boundaries?
- What is proposed, implemented, locally verified, and live verified?
- What is the latency and data-size budget for common actions?

See [Lessons register](lessons.md) for the recurring rework each question prevents.

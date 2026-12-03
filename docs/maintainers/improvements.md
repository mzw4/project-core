# Improvements proposals

This is the single prioritized register of **proposed** product and engineering improvements. It is neither the implemented feature index nor the active committed task backlog (which lives in [focused trackers](README.md) and [TODO](TODO.md)). Start empty; add proposals only when grounded in real user friction, engineering evidence, or explicit product goals.

## Prioritization model

Use one cross-category ranking and stable IDs. Rank by end-user impact, concrete evidence, dependencies, risk, and effort using clear qualitative reasoning rather than a falsely precise numeric formula.

| Urgency | Meaning |
| --- | --- |
| High / now | Confirmed correctness, security, privacy, persistence, spending, or core-journey gap |
| Medium / next | Repeated friction or a known near-term extension point |
| Future / conditional | Improvement justified only by future demand, scale, or another capability |

Statuses: `Proposed`, `Planned` (accepted scope), `In progress`, `Blocked`, `Done` (link evidence), `Deferred`, or `Dropped` (state reason or revisit trigger).

## Ranked proposals

| Rank | ID | Category | Improvement | Urgency | Effort | Status | Dependency |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `[rank]` | `[IMP01]` | `[category]` | `[concrete title]` | `[urgency]` | `[XS/S/M/L/XL]` | `Proposed` | `[none / ID]` |

## Entry template

```markdown
### [IMP01] [Concrete improvement]

**Owner:** [owner or unassigned] · **Added:** YYYY-MM-DD · **Status:** Proposed

- **User problem / trigger:** [specific observed friction or evidence]
- **Current state:** [what exists today and what does not]
- **Proposal:** [smallest complete scope]
- **Gain:** [user value, reliability, simpler ownership, lower cost, or capability]
- **Cost / loss:** [complexity, maintenance, coupling, latency, or migration burden]
- **Alternatives:** [configuration, existing component, simpler composition, do nothing]
- **Dependencies:** [prerequisites]
- **Completion:** [observable acceptance and verification]
- **Decision / revisit trigger:** [owner approval, demand, or measured threshold]
```

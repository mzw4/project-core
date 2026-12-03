# Maintainer work index

[Documentation map](../README.md) · [Unfinished projects](../projects/README.md) · [Open decisions](decisions/README.md) · [Active research](../research/README.md) · [Completed records](completed/README.md)

Use this index to find the single canonical owner of active engineering work. Focused trackers (`docs/maintainers/<topic>.md`) own task IDs, dependencies, blockers, and open acceptance criteria; specifications own behavior; limits inventories own restrictions; verification reports own actual evidence. A linked proposal or completed design never establishes implemented or verified behavior.

## Core maintainer registers

| Register | Purpose |
| --- | --- |
| [Cross-cutting TODO](TODO.md) | Fallback active backlog only for concrete tasks without a focused subsystem tracker |
| [Improvements proposals](improvements.md) | Ranked unapproved product and engineering proposals (distinct from committed tasks) |
| [Policies to revisit](revisitable-policies.md) | Accepted standing policies expected to change later, with explicit review triggers and authority |
| [Limits to revisit](limits-audit.md) | Ranked Remove / Change / Expand backlog for reviewing active limits and unbounded growth paths |
| [Agent guidance](agent-guidance.md) | Maintenance tracker and read-only dispatch qualification checklist for `.agents/` and `AGENTS.md` |
| [Open decisions](decisions/README.md) | Consequential unresolved product and architectural choices awaiting decision owners |
| [Completed tracker records](completed/README.md) | Filed closed and retired task bodies by year and topic (retaining stable IDs and dispositions) |

## Focused subsystem and project trackers

Add one row per focused tracker as projects and subsystems begin implementation:

| Area / project | Tracker | Canonical design / contract |
| --- | --- | --- |
| `[Subsystem or project]` | `[link to docs/maintainers/<topic>.md]` | `[link to feature/technical owner]` |

# Limits to revisit

This is the ranked **Remove / Change / Expand** backlog for reviewing runtime numerical limits, behavioral restrictions, and unbounded growth paths. Within each section, rank items by **how soon normal permitted usage reaches them** and **how severe the consequence is**—never by how arbitrary a constant looks.

IDs are stable; order may change. Entries here are prioritized recommendations, not adopted changes or measured capacity promises. Permanent limit inventories under [docs/limits/](../limits/README.md) retain all current limits, reasons, ratings, removal records, and ordinary defaults that need no action.

## Ranking method

First apply the [shared decision rule](../limits/README.md#entry-structure) to decide whether a restriction belongs at all, then prioritize action by exposure and consequence:

- **P1 — ordinary use soon:** reachable through normal supported workflows, causing a system stall, service stop, data/spending hazard, or broken common user journey. Investigate and fix first.
- **P2 — sustained or conditional use:** meaningful impact after natural data accumulation, a specific supported workflow, or a failure/recovery scenario. Promote if observed frequently.
- **P3 — extreme or future use:** thousands of manual actions, rare admin scenarios, or an unconnected future consumer. A severe theoretical impact alone does not make an unreachable trigger urgent.

Consider permitted call paths, automatic growth rate, hot-path frequency, protections upstream of expensive work, blast radius, recoverability, and real evidence. A page limit, timeout, or serialized lane is not automatically an input-work, queue-depth, or memory bound. Never “fix” unbounded work by silently dropping protected data.

Remove completed candidate rows from this backlog once delivered, while keeping their permanent history in the owning `docs/limits/<feature>.md` inventory.

## Remove

*(Unjustified restrictions to eliminate once verified. Stable IDs: `R01`, `R02`, ...)*

## Change

*(Active bounds, retention policies, or unbounded growth paths needing redesigned protections. Stable IDs: `C01`, `C02`, ...)*

## Expand

*(Legitimate envelopes that must expand alongside measured capacity qualification. Stable IDs: `E01`, `E02`, ...)*

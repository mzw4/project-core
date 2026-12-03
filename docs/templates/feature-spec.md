# [Feature name] — feature specification

| Status      | Current progress                                               | Last updated |
| ----------- | -------------------------------------------------------------- | ------------ |
| Not started | Specification drafted; awaiting review before implementation. | YYYY-MM-DD   |

## Purpose and audience

[One paragraph stating who benefits, what problem this solves, and what is currently implemented versus proposed.]

## Scope and non-goals

- **Included:** `[concrete supported capabilities]`
- **Explicitly excluded:** `[out-of-scope items and why]`

## End-user journeys

### Primary journey

1. **Starting state and prerequisites:** `[account role, resources, configuration, costs]`
2. **User action:** `[exact trigger and choices]`
3. **Observable result:** `[visible/API output and persisted state]`
4. **Return and recovery:** `[what survives reload, reconnect, or failure]`

### State and failure behavior

| Condition | User-visible result | Persisted effect | Recovery / next action |
| --- | --- | --- | --- |
| Ordinary success | `[result]` | `[effect]` | `[next action]` |
| Empty / missing data | `[result]` | `[effect]` | `[next action]` |
| Unauthorized / unavailable | `[result]` | `[effect]` | `[next action]` |
| Conflict / failure / timeout | `[result]` | `[effect]` | `[next action]` |

## Defaults, permissions, and limits

[Defaults, inheritance, who may change settings, supported limits (linking stable limit IDs), and explicit unsupported cases.]

## Acceptance criteria and stages

- **Stage 1 (smallest end-to-end vertical slice):** `[observable criteria]`
- **Later stages (optional):** `[incremental expansion]`
- **Qualification boundaries:** `[distinguish required pass, required measurement, exploration, and human/external acceptance]`

## Open decisions

- `[List unresolved consequential choices, or write None.]`

## Maintained records

- Implementation: `[link to docs/maintainers/<topic>.md]`
- Limits and constraints: `[link to docs/limits/<topic>.md]`
- Related technical design: `[link to docs/projects/<project>-tech-design.md or docs/technical/<topic>.md]`

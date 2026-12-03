# Product brief

**Status:** Draft · **Owner:** `[owner]` · **Last reviewed:** `YYYY-MM-DD`

Fill this out before broad implementation so engineers and AI coding agents build toward one unambiguous outcome, vocabulary, and launch boundary.

## Outcome

- **Product in one sentence:** `[plain-language description]`
- **Primary end user and setting:** `[who, where, device, frequency]`
- **Job to accomplish:** `[trigger, task, useful result]`
- **Existing alternative and friction:** `[observed problem]`
- **Distinct benefit:** `[specific improvement, labeled as evidence or hypothesis]`
- **First-success journey:** `[starting state → actions → observable result → how user confirms persistence]`
- **Return journey:** `[what the user finds tomorrow and can continue]`

## Scope

| Capability | Launch / Later / Excluded | End-user outcome | Evidence of need | Dependency |
| --- | --- | --- | --- | --- |
| `[capability]` | `[choice]` | `[outcome]` | `[source or hypothesis]` | `[none / dependency]` |

A competitor's feature list is never your scope. Deliver one complete end-to-end journey before building shallow versions of secondary features. Put conditional future ideas in [Improvements](../maintainers/improvements.md).

## Vocabulary and ownership

| Term | Meaning | Stable identity | Owner / scope | Lifespan | Not the same as |
| --- | --- | --- | --- | --- | --- |
| Account | `[meaning]` | `[ID]` | `[owner]` | `[lifespan]` | `[distinction]` |
| `[domain resource]` | `[meaning]` | `[ID]` | `[owner]` | `[lifespan]` | `[distinction]` |

Choose exact canonical nouns before writing routes, database tables, schemas, menus, and docs, and register them in [Project glossary](../glossary/README.md). Define spelling, plural, capitalization, internal key, and visible UI label together. Names are mutable display labels, never identity: specify whether resources can be unnamed, how placeholders appear, when smart names are generated, and how collisions are prevented atomically.

## Defaults that belong in the first specification

| Choice | Initial decision | Stored where? | Who can change it? |
| --- | --- | --- | --- |
| Appearance and motion (if UI) | `[policy or N/A]` | `[device / account]` | `[controls]` |
| Primary surface and navigation | `[UI layout, CLI commands, or API surface]` | `[scope]` | `[controls]` |
| Save and conflict behavior | `[manual / autosave]` | `[document]` | `[behavior]` |
| Search, sort, filters | `[defaults]` | `[URL / local state]` | `[controls]` |
| New resource naming | `[rules]` | `[server]` | `[controls]` |
| Access control and permissions | `[rules]` | `[authoritative scope]` | `[authority]` |
| Execution and cost limits | `[limits or N/A]` | `[scope]` | `[authority]` |
| Retention and deletion | `[policy]` | `[server]` | `[controls]` |

## User journeys and state coverage

Specify starting state, user action, visible result, persisted effect, failure, and recovery for every critical journey—covering first use, repeat use, another tab/device, expired credentials, empty data, filtered-empty data, cancellation, and interrupted responses. Keep starter choices concise and real rather than shipping an overwhelming catalog of partial options.

## Constraints and success

- **Devices, browsers, and accessibility targets:** `[targets]`
- **Data sensitivity, tenant boundaries, and retention:** `[requirements]`
- **Deployment target, team size, and operating budget:** `[constraints]`
- **Responsiveness and scale targets:** `[measurable budgets and representative workloads]`
- **Reliability and recovery expectations:** `[observable outcomes]`
- **Claims requiring live evidence:** `[claims and verification gates]`

## Open decisions

| Question | Recommended option | Gain | Cost / limitation | Decision owner |
| --- | --- | --- | --- | --- |
| `[question]` | `[option]` | `[benefit]` | `[tradeoff]` | `[owner]` |

Resolve decisions that alter identity, authorization, durability, spending, or the core user journey early. Routine reversible implementation choices do not need a formal decision ceremony.

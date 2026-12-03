# Tracking limits and constraints

A **limit** is any deliberate restriction on capacity, access to supported features, selection, retention, payload size, concurrency, scheduling, or behavior. A limit need not be a number: “only search the active project” and “single identity provider” both qualify. Track deliberate **No limit** choices, **Removed** limits, and **unbounded growth paths** alongside active caps. This register is a maintained inventory, not a mandate to expand every cap.

## One owner per purpose

- **Feature specification (`docs/features/` or `docs/projects/`):** owns behavior and accepted requirements.
- **Limits inventory (`docs/limits/<feature>.md`):** owns that feature's limits, rationale, restrictiveness, overflow behavior, and baseline evidence. Shared mechanisms belong to their owning feature once; consumers link to that stable ID rather than duplicating tables.
- **Focused maintainer tracker (`docs/maintainers/<feature>.md`):** owns implementation tasks and acceptance criteria.
- **[Limits to revisit](../maintainers/limits-audit.md):** ranks concrete Remove / Change / Expand candidates and links their trackers without duplicating checklists.
- **[Policies to revisit](../maintainers/revisitable-policies.md):** retains decision authority and review triggers for accepted standing policies.

## Entry structure

**Shared rule for choosing limits:** Always enforce necessary protective lower and upper bounds at the boundary that owns the value or resource—derived from valid input ranges, correctness invariants, external quotas, authorized spending ceilings, or concrete resource constraints. Reuse existing protections rather than adding redundant caps (for example, rejecting negative quantities and paginating queries protect correctness and read cost without artificially capping how many items a user may own).

Leave supported behavior open by default. Add an additional minimum, maximum, or behavioral restriction only for an explicit product requirement or a concrete failure mode or cost that justifies restricting legitimate use. State why this dimension and value address the need and what valid use they exclude. Label unmeasured allowances as **provisional**, never as capacity promises. A convenient first implementation or short example list is never justification by itself.

Every inventory entry (`docs/limits/<feature>.md`) records:

1. **Stable ID** (feature prefix + number, for example `API01`; never renumber or reuse retired IDs).
2. **Value or behavioral restriction, scope, and exact units.**
3. **Status and baseline evidence:** `Current`, `Reported`, `Historical — needs recheck`, `Proposed`, `Removed`, or `No limit`.
4. **Restrictiveness rating** (table below; separate from priority).
5. **Rationale, tradeoff, and boundary behavior:** exactly what happens at the boundary (`refusal`, `omission`, `pagination`, `queuing`, `eviction`, `backpressure`, or `pause`). Write “reason unknown” honestly when no basis is established.
6. **Owning implementation and specification links.**

Keep removed and no-limit entries permanently in the inventory stating what was removed, why, and which independent controls still protect the system (for example, removing a total stored-item cap does not permit unbounded per-request reads or memory use).

## Restrictiveness ratings

Qualitative judgments—never benchmark certifications:

| Rating | Meaning |
| --- | --- |
| **Very safe** | Strongly restrictive; may exclude substantial valid content, evidence, or supported workflows |
| **Safe** | Conservative allowance, bounded batch, or short window |
| **Medium** | Moderate envelope or context-dependent behavioral choice |
| **Liberal** | Substantial finite work or data allowance; qualification still required |
| **Too liberal** | Unbounded growth or a known scaling hazard remains |

“Very safe” does not automatically mean good UX or secure. Use `— (removed)` or `— (superseded)` when no bound remains to rate. A **Too liberal** dimension may still be low priority (`P3`) if only extreme manual misuse can reach it.

## What belongs here vs. pure invariants

Include engineering envelopes, tunable safety values, product defaults, payload/query/queue/cache sizes, timeouts, unsupported capabilities, and restrictions that hide or truncate data.

Do **not** turn non-negotiable correctness or security invariants into tuning candidates: authorization, tenant isolation, exact identity, transaction atomicity, no double spending, or prohibiting untrusted code execution. Discretionary implementation choices *around* an invariant (such as payload caps, retry windows, or cache eviction policies) still belong here while naming the protected invariant.

## Missing bounds and growth-path inventory

Explicitly inventory **no bound at this stage** for every growing query, loop, queue, cache, or retained collection. Distinguish clearly:

- candidate rows scanned before scoring/filtering vs. rows returned;
- bytes hydrated or accumulated in RAM vs. database page size;
- total retained storage bytes vs. per-record length or age window;
- concurrent executions vs. pending queue depth, wait age, and memory.

Prefer bounded work with continuation/pagination over silent lossy truncation. Update the owning inventory in the same change whenever code adds, alters, removes, or intentionally declines a limit.

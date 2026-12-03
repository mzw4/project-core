# Policies to revisit

This register tracks **accepted standing policies** that the project owner expects to reconsider later—not unresolved design questions or active implementation tasks. Each linked canonical policy owns current requirements; entries here record why, when, and by whom reconsideration occurs.

**Important:** Reaching a review trigger never expires a rule, increases permissions, or authorizes relaxing a policy automatically. Read relevant entries when changing the linked policy or approaching a trigger, not on every routine task.

## RP01 — Per-task spending ceiling

- **Current policy:** [AGENTS.md — Work discipline](../../AGENTS.md#work-discipline) and [Verification — Spending](../../.agents/rules/verification.md#spending). Standing paid-execution allowance is **$10 per task/run** (aggregate across all external APIs, model providers, billed compute, delegates, and retries) without requiring separate per-call approval; spending above **$10** requires explicit authorization.
- **Why revisit:** As live-provider test suites, cloud benchmarks, or autonomous parallel workflows scale up—or for projects with zero external billing—the standing allowance may need to be raised, lowered, or tightened to $0.
- **Review trigger:** Recurring authorized workflows hit the $10 cap frequently, autonomous/parallel paid runs materially change cost exposure, or the project owner wants a stricter limit.
- **Decision authority:** The project owner / account owner. Changing the standing ceiling requires updating both this entry and the canonical policy links together.

## RP02 — Pre-launch compatibility policy

- **Current policy:** [AGENTS.md — Pre-launch compatibility policy](../../AGENTS.md#pre-launch-compatibility-policy), the sole binding text. While pre-launch with no production users, legacy backward compatibility, old-schema migrations, and parallel compatibility readers are prohibited across storage, APIs, protocols, and code; incompatible local development data is disposable.
- **Why revisit:** Supporting real production users or public API consumers requires explicit compatibility windows, safe migrations, deprecation schedules, and zero-downtime upgrade paths.
- **Review trigger:** Before onboarding real production users, publishing a stability-guaranteed public API, or promising persisted user data across releases. Present proposed compatibility windows and maintenance costs to the project owner.
- **Decision authority:** The project owner through an explicit policy-change request matching the protection block in `AGENTS.md`. General feature work, startup errors, rebases, or approaching a launch never relax this rule automatically.

## RP03 — Verification and test policy

- **Current policy:** [Verification — Select checks for the task](../../.agents/rules/verification.md#select-checks-for-the-task). Impact-selected static checks, automated tests, and real-caller end-to-end checks run by default, scaled to consequence and uncertainty.
- **Why revisit:** During early rapid prototyping, a project owner may explicitly choose to pause heavy automated test suites or restrict new test authoring in favor of static checks and focused manual/native checks—or, conversely, may tighten merge gates to require full CI, mutation testing, or staging verification before release.
- **Review trigger:** Explicit project-owner decision to pause/resume suites, enable/disable hosted CI, or introduce formal release gates.
- **Decision authority:** The project owner. Any active pause or extra mandatory gate must live in `.agents/rules/verification.md` and `AGENTS.md` rather than ad-hoc chat folklore.

## Maintaining this register

Keep stable IDs (`RP01`, `RP02`, ...), a link to the sole canonical policy owner, why to revisit, concrete triggers, and decision authority. Add only deliberate standing policies expected to evolve—never every minor constant. When a policy changes, update its canonical owner, this entry, and [decision history](../documentation-changelog.md) in the same change. Retire superseded entries with a link to their replacement rather than deleting their IDs.

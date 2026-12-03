# Verification and paid execution

## Choose the execution location

Before running a check, decide what it must establish and where it should run. Explicit developer instructions about the testing setup override defaults.

| Work | Default location |
| --- | --- |
| Bounded static checks, unit tests, local integration tests, functional debugging | Local checkout with owned disposable databases, directories, and ports |
| Reproducible speed, latency, throughput, or frame-pacing measurements | Project's designated benchmark host or approved client device; record hardware, load, and environment |
| Heavy untimed checks or builds that compete with interactive workstation work | Dedicated CI or managed verification worker when configured and available |
| Rendered UI or device-specific functional checks | Representative browser or target device |

Never represent incidental elapsed times from a busy developer workstation as official performance evidence. Check whether a configured verification-policy override exists in [RP03](../../docs/maintainers/revisitable-policies.md#rp03--verification-and-test-policy) before expanding or skipping suites.

## Select checks for the task

Select checks by risk and impact; do not equate a large test count, a passing build, or a single screenshot with complete acceptance. Choose the smallest boundary that proves each claim:

| Change | Required evidence boundary |
| --- | --- |
| Pure policy, parsing, precedence, state transitions | Focused unit cases with independent expected outcomes |
| Transactions, authorization, persistence, revisions | Integration tests using real disposable persistence |
| API, SDK, or external protocol | Actual serialization and transport fixtures; generated-client checks |
| Critical end-user workflow | End-to-end browser, CLI, or API journey through real local runtime and persisted result |
| Concurrency, recovery, or interruption | Ordering barriers or observable events; crash/interruption/restore checks at real boundaries |
| UI layout, interaction, motion, accessibility | Rendered inspection with keyboard, viewport, theme, and state checks |
| Agent guidance | `node scripts/check-agent-guidance.mjs` plus review of triggers and links |
| Documentation or prose alone | Link/anchor check (`--all-docs` when moving/renaming) and content review |

Exercise changed behavior—including review fixes—through the real caller in a representative scenario and a meaningful failure case where feasible. Add regression coverage for confirmed defects. Avoid tests that mirror private helper structure or duplicate implementation logic.

Preserve valid earlier results when their caller, setup, and dependencies remain unchanged; if repeating a cheap check is simpler than proving earlier evidence still applies, repeat it. Never delete existing coverage, skip failing assertions, hardcode test cases, weaken thresholds, or insert arbitrary sleeps to mask races. Never claim a full check passed from a narrower subset.

### Prepare a representative scenario

Before designing a fix around a fixture, show how a supported producer and its admission rules reach the case, or identify the requested new path. Inserting invalid or synthetic data directly into storage can exercise a helper without demonstrating that real callers can reach it.

- **Own disposable resources:** isolate temporary tenants, databases, directories, ports, subprocesses, browser contexts, and build caches. Preserve developer data, unrelated work, and any running preview.
- **Block unexpected outbound calls:** override live discovery and paid-execution settings in automated fixtures. Use restricted database roles when verifying tenant or row-level isolation; a superuser check cannot prove row-policy enforcement.
- **Preserve realistic lifecycles:** run normal initialization before saving a reusable fixture; test immutable/committed and editable/draft representations separately when both are supported.
- **Prove preconditions before asserting denial:** for privacy or authorization denial checks, confirm the target resource or private event actually exists and is visible to its legitimate owner before verifying another actor is denied and protected state remains unchanged.
- **Exercise interruption and recovery boundaries:** test immediately after cancellation, revocation, disconnect, or failure, verifying both offered controls and admitted operations before and after recovery completes.

### Run and report the selected checks

Format only changed files with the project's pinned formatter; avoid repository-wide formatting churn. Batch static checks (formatting, typecheck, lint, schema/config check, guidance check) after coherent sets of changes. Repeat only checks affected by subsequent edits; do not rerun heavy checks solely because a commit or prose-only documentation edit occurred.

Inspect unfamiliar script or fixture side effects before running them. Restore temporary settings and stop only processes started by your task; never kill another contributor's or agent's runtime.

Before costly verification, confirm only prerequisites used by that run. Classify failures as **product**, **fixture**, or **environment** before retrying. Do not repeat an unchanged environmental failure; continue independent work or report the blocker. Distinguish fixture repair from working product behavior.

**Keep a concise verification record.** Record what was tested, the exact revision or working diff, real versus substituted dependencies, outcomes, and material failures or limits in the handoff or dedicated [verification report](../../docs/verification/README.md). Label evidence explicitly by tier: **static**, **unit/fixture**, **local integrated**, **native/staging**, **live provider**, or **performance**. A fixture does not prove live-provider behavior; a local build does not prove deployment readiness.

Use stress or load testing only for an explicit requirement or concrete growth, concurrency, latency, or retention risk. State the workload, question, pass-versus-measurement obligation, and stop condition before running, following [Performance measurement](../../docs/performance/measurement.md#planning-comparisons).

### Temporary files and cleanup

**Each task owns its temporary files.** When scratch is needed, use a fresh temporary path so independent jobs do not collide, keeping disposable builds, extracted sources, and raw logs in task-owned scratch. Edit or remove only scratch created by your job or handed to you by its previous owner on the same task; a resumed job can reuse that location. Keep deliverables separate, give another task only the result it needs from a stable location under existing permissions, and reuse shared inputs and caches through their owners.

For large local runs, check available disk space before starting. Use normal tool cleanup after the last dependent consumer finishes, once retained results work with their companion files. Leave unfamiliar files alone, even inside task scratch. Preserve explicit keep requests, required asset originals, and replay material needed for a concrete purpose (an active control baseline, unresolved failure, or explicit keep request, with reproducible Git commits, inputs, settings, and commands). If bulky scratch must stay, report where it is and what will release it in the handoff. Routine cleanup needs no inventory, hashing, disk scan, separate agent turn, or separate report.

Record specific missing coverage, reproduction steps, and expected behavior once in the owning maintainer tracker, using [TODO](../../docs/maintainers/TODO.md) only without a focused owner. Deferred verification is never acceptance.

## Rebase verification

A history-only or mechanically resolved rebase or merge does not require runtime requalification when [patch comparison and upstream-overlap review](../skills/rebase/SKILL.md#review-and-verify-reconciliation) confirm unchanged behavior and valid prior assumptions. For semantic conflict resolutions, run the smallest checks covering the affected behavior and a relevant failure condition, plus affected static checks and changed-file formatting. Reuse valid prior results for unchanged contracts. Broaden checks only for a specific invalidated assumption, introduced failure, or explicit task requirement.

For a routine merge, review incoming changes and destination overlap once, reuse valid source verification, run only checks required by reconciliation, and complete the authorized history operation. Do not start runtime services, rebuild unchanged artifacts, or rerun full qualification solely because code merged. If resolving a conflict changes user-visible behavior and earlier evidence no longer covers it, run a focused end-to-end check of that interaction before calling the merge ready.

When storage formats or seed definitions change during reconciliation, check the configured local development target and apply the [Pre-launch compatibility policy](../../AGENTS.md#pre-launch-compatibility-policy) directly rather than building ad-hoc migrations.

## Spending

Standing paid-execution allowance is **$10 per task/run** (aggregate across all external APIs, model providers, billed compute, delegates, and retries) under [RP01](../../docs/maintainers/revisitable-policies.md#rp01--per-task-spending-ceiling). An explicit task-specific ceiling overrides the default. Do not exceed the ceiling without explicit approval; having credentials in the environment never authorizes exceeding it. Use another account only with its owner's explicit permission.

Resuming, delegating, or extending a task carries its spending and outstanding commitments forward under one shared task ceiling. Only the project owner resets the balance. If the next paid step could exceed the ceiling, stop and ask for an increase that reports both settled spend and outstanding commitments; continue independent unpaid work where permitted.

Count settled cost plus outstanding or uncertain commitments across all providers, delegates, calls, and billed compute against one aggregate ceiling. Reserve conservatively before dispatch; do not dispatch without a credible upper bound and accounting. Cancellation, invalid output, or missing usage data do not prove zero cost. **No automatic paid retries** in scripts, tests, or adapters unless an explicitly configured runtime escalation policy governs them (and those calls still share the task ceiling).

For temporary billed compute or hosting, complete all non-billed setup before starting metered capacity and ensure an independent bounded shutdown mechanism exists. Keep live-provider requests out of automated default test suites; keep keys, private prompts, and raw traces out of Git.

### Cost reporting

Whenever a task involves paid external calls or billed compute, lead with actual or best-estimated real spend relevant to the task. Prefer provider billing or usage evidence; when incomplete, estimate from observed usage and applicable rates, explain the calculation and material uncertainty, and report only the precision supported by evidence. If no defensible estimate is possible, state what is unknown.

Budget allocations, ceilings, and reservations are not spend: report them separately only when they affect remaining authorization, unresolved charges, or a developer decision. Separate settled charges from outstanding reservations or uncertain commitments; when a charge settles, replace its reservation with the settled charge. Never double-count the same work or present a budget limit as estimated spend.

---
name: root-cause-debugging
description: >-
  Diagnose missing, flaky, or unexpected system or AI behavior using controlled positive-control
  experiments, then work backward to a general root-cause fix; not routine syntax or typo fixes.
---

# Debug systematically from a positive control

Treat unexpected or missing behavior as a testable hypothesis about state, inputs, conditions, and causal links. Use temporary, reversible positive controls (hardcoded inputs, forced branches, or isolated minimal reproductions) to expose the exact missing link, then remove assistance step by step until the real general path works. Scripted or forced success is diagnostic evidence, never proof that the real feature works.

## Establish target and baseline

Define observable success, starting conditions, permitted alternatives, and failure or recovery semantics. Follow [Verification](../../rules/verification.md) for isolation, fixtures, and spending limits. This skill grants no execution or paid-call authorization.

Capture a clean baseline in a disposable environment: exact revision, inputs, configuration, persisted state, permissions, environment, logs, and actual outputs.

Trace the earliest failing boundary along the full pipeline:

`trigger/input → routing/admission → context/data preparation → decision/computation → authorization → mutation/execution → persistence/invalidation → projection/output → feedback/retry`

Check upstream feasibility before blaming downstream logic or AI models: missing inputs, stale caches, invalid references, swallowed errors, and rejected preconditions frequently masquerade as downstream logic or model failures.

## Run informative experiments

Record for each diagnostic step: hypothesis, baseline, exact single intervention, predicted distinguishing outcome, actual outcome, cost (if any), and next decision. Keep failed experiments visible. Prefer matched seeds or snapshots and change one meaningful variable at a time; repeating identical calls measures variance, not causation.

**Verify the intervention actually reached the consumer.** Before interpreting an experiment (especially before paying for an external API or model call), inspect the final assembled request, context, or state received by the component under test. Changing a config field or source record does not prove the intervention survived serialization, caching, or projection.

## Work backward from hardcoded success

1. **Establish a positive control:** temporarily force the expected input, state, simplified context, or explicit action to prove downstream execution can succeed. Label every intervention clearly and keep it strictly reversible and outside committed production code.
2. **Isolate the missing link:** ask what fact, permission, state transition, option, or capability the positive control supplied that the real path lacked. When multiple interventions were combined to get success, remove each one individually to expose interactions.
3. **Fix the general semantic owner:** repair the actual missing link at its owning layer—input preparation, state transition, cache invalidation, schema/contract, prompt context, or error propagation—following [Preserve precise history and solve the general cause](../../../docs/technical/architecture-principles.md#preserve-precise-history-and-solve-the-general-cause). Never leave behind entity-specific special cases, test-case hardcoding, silent fallbacks, or diagnostic forcing disguised as configuration or prompt text.

## Verify and finish

Remove all diagnostic forcing and temporary instrumentation. Exercise the real end-to-end trigger, preparation, admission, execution, and persistence through the normal caller. Include a meaningful counterexample (missing prerequisite, competing option, or failure case) and vary incidental inputs so special-case assumptions cannot hide. Never tune thresholds solely to make one target case pass at the expense of valid alternatives.

Report the interventions tried, the root cause confirmed, the general fix (or why no defect exists), verification evidence, and remaining uncertainty. When a fix is authorized and applied, add regression coverage under [Verification](../../rules/verification.md#select-checks-for-the-task) and add a **Bug fixes** entry in the [detailed daily changelog](../../../docs/documentation-changelog.md#detailed-daily-changelog) recording the symptom, technical fix, root cause, and verification and limits.

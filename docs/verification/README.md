# Verification records and evidence standards

This directory holds bounded verification evidence reports. Keep this index for navigation and shared evidence standards; detailed results live in topic reports (`docs/verification/<topic>.md` or `docs/verification/<topic>/<year>/YYYY-MM-DD-<question>.md`).

[Verification rules](../../.agents/rules/verification.md) own check selection, execution location, representative scenarios, and spending limits. Use the [verification-report template](../templates/verification-report.md) when a task requires a durable standalone report.

## Evidence tiers (label explicitly)

Never present lower-tier evidence as proof of a higher tier:

| Tier | What it establishes | What it does **not** establish |
| --- | --- | --- |
| **Static check** | Syntax, types, formatting, link/anchor/schema/boundary rules | Runtime behavior, UI layout, or performance |
| **Unit / fixture** | Pure logic, parsing, invariants, and mocked/stubbed boundaries | Real database plans, real network/provider behavior, or UI rendering |
| **Local integrated** | Real local runtime, disposable persistence, and real API/UI flows | Hosted deployment config, production IAM/callbacks, or multi-host scale |
| **Native / staging** | Real packaged runtime or deployed staging environment and secrets/roles | Live third-party billing/webhooks unless actually exercised |
| **Live provider** | Real external API/model/payment behavior under explicit bounded budget | Sustained load capacity or permanent third-party stability |
| **Performance** | Matched control-vs-candidate CPU, latency, memory, or throughput under stated workload | Unmeasured workloads, different hardware, or unrelated feature correctness |

A signature fixture never verifies a deployed webhook callback. A container image build never proves the cloud account can launch it. A backup file never proves restoration works.

## Failure, concurrency, and release verification principles

- **Verify refusal AND unchanged state:** for denied mutations, confirm the resource existed first, then assert both the error and unchanged database state, audit logs, and side effects.
- **Prove races deterministically:** use synchronization barriers or observable events to force real concurrency interleavings; launching concurrent calls together (such as `Promise.all` or parallel tasks) alone does not prove a race occurred, and `sleep` calls are never synchronization.
- **Release readiness:** keep required launch prerequisites (restricted runtime DB roles, secret rotation, callbacks, billing, retention/deletion, backup restoration drills, monitoring) separate from optional product improvements.

## Recorded verification reports

Index topic reports here as they are created:

- *(No verification reports recorded yet.)*

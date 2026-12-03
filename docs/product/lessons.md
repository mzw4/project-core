# Lessons register

This register connects recurring product, engineering, and AI-agentic pitfalls to the exact boundary or rule that prevents them from day one.

## Product and UI lessons

| Recurring pitfall | Specify upfront | Canonical owner |
| --- | --- | --- |
| Endless “make it smoother” polish cycles | Motion policy, role timings, exit lifecycles, reduced motion, and rendered checks | [Interaction and feedback](../ui-ux/interaction-and-feedback.md) |
| Animations exist in code but never visibly run | Effective playback precedence, device overrides, offscreen pause, fresh-storage checks | [Interaction and feedback](../ui-ux/interaction-and-feedback.md) |
| Focus styling patched separately per control | Shared focus tokens and accessible primitives tested across every theme and forced colors | [Design system](../ui-ux/design-system.md) |
| Copy sounds like database internals | Plain user-facing wording reviewed across states, surfaces, and accessible names | [User-facing language](../ui-ux/user-facing-language.md) |
| Slow refreshes overwrite unsaved user drafts | Separate remote snapshot, editable draft, baseline revision, and in-flight save | [Data and API](../technical/data-and-api.md) |
| Empty array ambiguously hides loading or errors | Explicit state model (`loading`, `empty`, `no-matches`, `stale`, `failed`, `ready`) | [Interaction and feedback](../ui-ux/interaction-and-feedback.md) |
| Docs or examples present roadmap ideas or imaginary APIs as shipped | Verify examples against real contracts; label implemented behavior, targets, and proposals | [Documentation system](../documentation-system.md) |

## Architecture, data, and reliability lessons

| Recurring pitfall | Specify upfront | Canonical owner |
| --- | --- | --- |
| Mutable display names act as IDs and break links | Immutable IDs everywhere; names are display prose; atomic uniqueness in storage | [Data and API](../technical/data-and-api.md) |
| Composite cache/lookup keys silently collide | Structured tuples or unambiguous canonical encoders; test delimiter-containing IDs | [Data and API](../technical/data-and-api.md) |
| `omitted`, `null`, `""`, and `[]` drift across clients | Explicit presence table verified on actual wire payloads per client language | [Data and API](../technical/data-and-api.md) |
| Vendor SDK types leak across domain and UI code | Narrow task-oriented adapters; keep application IDs and domain models canonical | [Architecture principles](../technical/architecture-principles.md) |
| “DRY” spawns speculative frameworks | Share real semantic policy; keep distinct workflows separate; require real consumers | [Architecture principles](../technical/architecture-principles.md) |
| UI preview disagrees with server admission | Single shared server policy owner; capture grants before mutation; revalidate at commit | [Architecture principles](../technical/architecture-principles.md) |
| Timed-out requests leak sockets and capacity | Dual-clock deadlines, per-role bounded owners, keep slot until actual resource closure | [Reliability and persistence](../technical/reliability-and-persistence.md) |
| Paged endpoints still scan or re-query whole tables | Inspect real query plans on aged data; hoist invariant per-row lookups | [Performance](../performance/README.md) |
| Pre-launch code bloats with legacy migrations | Explicit owner-governed pre-launch no-compatibility policy until real users exist | [AGENTS.md](../../AGENTS.md#pre-launch-compatibility-policy) |

## AI agentic coding lessons

| Recurring pitfall | Specify upfront | Canonical owner |
| --- | --- | --- |
| Bloated `AGENTS.md` triggers context rot and skips rules | Keep root concise with non-inferable facts only; route topic rules and skills on demand | [Guidance maintenance](../../.agents/skills/guidance-maintenance/SKILL.md) |
| Agents ignore prose style guides or forget boundaries | Enforce deterministically via linters/scripts with agent-readable remediation messages | [Security and agent trust](../technical/security-and-agent-trust.md) |
| Agents game tests or swallow errors to get green runs | Prohibit test-assertion weakening, sleeps, hardcoding, and silent fallbacks; audit test diffs | [AGENTS.md](../../AGENTS.md#no-silent-fallbacks-or-verification-gaming) |
| Agents agree with flawed assumptions or self-approve diffs | Anti-sycophancy rule plus fresh-context / independent read-only review for risky changes | [Review](../../.agents/skills/review/SKILL.md) |
| Parallel agent tasks stall waiting on sibling branches | Enforce strict independent-completion check; group coupled work in one assignment | [Create parallel tasks](../../.agents/skills/create-parallel-tasks/SKILL.md) |
| Private AI tool memory silos project knowledge | Ban per-tool private memory; keep all durable rules and facts in versioned repo docs | [AGENTS.md](../../AGENTS.md#documentation-is-a-maintained-source-of-truth) |
| Untrusted issue/PR/dependency text hijacks agent tools | Strict three-tier trust plane (Control / Work / Data) plus sandboxed deterministic brokers | [Security and agent trust](../technical/security-and-agent-trust.md) |
| Documentation turns into an unmaintained chronological pile | One canonical owner per topic, bounded dated evidence/changelogs, continuous tracker filing | [Documentation system](../documentation-system.md) |
| Local simulation mistaken for production readiness | Label evidence tiers explicitly (`static`, `unit/fixture`, `local integrated`, `native/staging`, `live provider`, `performance`) | [Verification](../verification/README.md) |

## Do not overcorrect

Settle irreversible boundaries early (identities, authorization, durability, ownership), build one complete real vertical slice, and expand only when real user needs or measured constraints justify the complexity.

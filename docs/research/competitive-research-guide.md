# Competitive and reference research guide

Study a reference product or library to answer one concrete design or engineering question. Never copy a competitor's entire scope or infer its backend architecture from how its interface looks.

## Research brief

Before investigating, state:

- **Decision to inform:** the specific product or engineering question.
- **Target audience and user task:** who is acting and what they need to accomplish.
- **Surfaces:** marketing, onboarding, dashboard, settings, editor, CLI, API, docs.
- **Short reference list and reason for each:** pick the strongest two to four references per question rather than a sprawling brand list.
- **Evidence needed:** rendered interaction, accessibility tree, primary source, official docs, or package manifest.
- **Timebox and stop condition:** enough direct evidence to make the decision cleanly.

## Inspect the actual experience

1. Open the live product, runnable package, or official documentation. Record date, URL/package, version/commit, environment, auth state, and (for UI) viewport, theme, and motion preference.
2. Execute the real flow end to end: for UIs, open, hover, focus, type, select, submit, cancel, dismiss, retry across keyboard, touch, and narrow/short viewports; for APIs, CLIs, or libraries, run real calls, flags, edge inputs, cancellation, and error paths.
3. Separate live runtime evidence from static artifacts: a screenshot shows layout (never timing or focus), a saved HTML snapshot omits authenticated and lazy-loaded runtime state, and a bundled library marker or `<canvas>` never proves which library drives a specific behavior.
4. Inspect DOM/ARIA or public source and types where available, distinguishing authored source from bundled output. A public marketing repository often omits the live product; when code is closed-source or incompatibly licensed, study observable behavior only and build an independent clean-room implementation.
5. Before proposing code or library reuse, check exact license, version, dependencies, extension points, and maintenance health.
6. Record an explicit disposition (**Adopt**, **Adapt**, **Reject**, or **Investigate further**), the local semantic owner, and how the outcome will be verified.

Use authorized accounts and disposable data for any state-changing inspection. Never mutate real accounts or copy proprietary prompts, undocumented private APIs, customer data, or unlicensed assets. Use the [reference-study template](../templates/reference-study.md) for durable studies.

## Compare mechanisms, not adjectives

| Observation | Direct evidence | Why it helps our end user | Disposition | Local owner | Verification |
| --- | --- | --- | --- | --- | --- |
| `[concrete behavior]` | `[source + date]` | `[reason]` | `Adopt / adapt / reject / unknown` | `[module]` | `[journey]` |

Replace “make it smooth like X” with an exact interaction contract (trigger, properties, duration, easing, exit, reduced-motion fallback, acceptance). Replace “their library is flexible” with a capability matrix covering required operations, error semantics, extension hooks, and unsupported cases.

## Library evaluation criteria

Check whether existing repository dependencies already solve the problem before adding a new package. Evaluate candidates on:

- Fit for the exact required interaction and current runtime/framework version.
- Accessibility and keyboard semantics (including portals and focus return).
- Data ownership, controlled state, serialization fidelity, and extension hooks.
- Bundle/runtime overhead, SSR compatibility, browser/platform support, license, and active maintenance.
- Testability, exit/migration cost, and explicit unsupported cases.

Keep research separate from accepted design contracts and active task trackers. Recheck stale evidence before relying on it for a high-cost decision.

# UI/UX and interaction handbook

A practical standard for designing interfaces, choosing interaction patterns, writing user-facing language, and implementing accessible, resilient frontends. Every frontend or UI/UX task starts with the short [UI/UX essentials](../../.agents/rules/ui-ux.md), then loads only the matching chapter below.

## Chapters

| Topic | Chapter |
| --- | --- |
| Semantic tokens, themes, component ownership, navigation, iconography | [Design system](design-system.md) |
| Motion policy, interaction behaviors, readable operation states, search, notifications, settings, save/recovery UI | [Interaction and feedback](interaction-and-feedback.md) |
| User-facing copy, perspective, labels, warnings, errors, generated text, review checklist | [User-facing language](user-facing-language.md) |
| Component composition, state ownership, async/stale fencing, CSS layout, localization, WCAG 2.2 accessibility, frontend performance | [Frontend implementation](frontend-implementation.md) |

## Authority and interpretation

- **Rules** (accessibility, truthfulness, privacy, authority boundaries, composition integrity) are binding engineering guardrails for in-scope work.
- **Preferences and starting values** (specific default timings, subtle focus styling, layout defaults) are adaptable starting points; change them deliberately for the product's brand and audience and record the choice in [Design system](design-system.md#project-decisions).
- **No false precision:** base UI decisions on measurable fit, target size, decision-information coverage, task completion, and state transitions—never generic folklore such as “the three-click rule” or universal item caps. Separate normative accessibility criteria (WCAG 2.2) from product conventions and unverified hypotheses.
- **Root boundaries always win:** security, privacy, server authority, spending limits, and the [Pre-launch compatibility policy](../../AGENTS.md#pre-launch-compatibility-policy) are never tunable UX preferences.

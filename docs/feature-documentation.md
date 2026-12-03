# Feature documentation structure

Use one maintained behavior owner per feature. The [design workflow](../.agents/skills/design/SKILL.md#feature-spec-or-technical-design-requests) determines whether to update an existing document or create a cross-linked feature-specification and technical-design pair. Apply the content rules below to the chosen documents. Project history must link canonical contracts rather than duplicate them.

Project specifications and technical designs include the compact status table defined in [Project status and completion](../.agents/rules/documentation.md#project-status-and-completion). Update dates only for substantive changes, never unchanged rereads. At genuine completion, follow [contract promotion and completed filing](documentation-system.md#current-contracts-and-completed-projects). Supporting evidence and navigation indexes need no duplicate live status table.

Starter templates are available in [feature-spec.md](templates/feature-spec.md) and [tech-design.md](templates/tech-design.md).

## Required content

### Feature specification

A feature specification owns **what end users or callers can do**:

- Purpose, primary audience, and user problem solved.
- Supported behavior, concrete target scenarios, and end-to-end journeys (starting state → actions → observable result → persisted effect → return/recovery).
- Explicit scope and non-goals.
- Defaults, controls, and permissions.
- Meaningful failure, empty, conflict, and cancellation cases.
- Measurable acceptance criteria and incremental delivery stages.
- Clear separation between implemented behavior, accepted-but-undelivered targets, and unapproved proposals.

For costly qualification (load tests, live-provider evaluations, human usability studies), specify the workload and distinguish **required pass**, **required measurement**, **exploration**, and **external/human acceptance**. State what a failure means; never silently create a capacity promise.

### Technical design

A technical design owns **how the system delivers the feature**:

- Module ownership, call flow, and dependency direction (citing [Architecture principles](technical/architecture-principles.md)).
- Data models, stable identities, public/internal schemas, and presence semantics (omitted, `null`, empty).
- State transitions, single semantic mutation owner, concurrency/idempotency, and persistence/restoration lifecycles (following the [Pre-launch compatibility policy](../AGENTS.md#pre-launch-compatibility-policy)).
- Authorization, privacy, trust boundaries, and failure/recovery semantics.
- Performance and scaling analysis across growing dimensions, including bounds and invalidation.
- Extension seams and deliberate v1 specificity (owner, limit, seam, expansion trigger).
- Verification strategy, tradeoffs, pre-mortem failure modes, and open decisions.

### Maintained records section

Every new or substantially changed feature specification, technical design, or persistent feature owner includes a **Maintained records** section linking its companion owners:

- **Implementation:** the focused `docs/maintainers/<topic>.md` task and progress tracker (stable work IDs, dependencies, completion criteria, and open acceptance).
- **Limits and constraints:** the owning `docs/limits/<topic>.md` inventory under [limits tracking](limits/README.md), recording numerical and behavioral choices, rationale, restrictiveness, evidence baseline, removed/no-limit decisions, and any unbounded growth paths. Reuse existing inventories for shared mechanisms rather than duplicating copies per project.
- **Related contract or design:** the counterpart design or promoted canonical contract when needed to distinguish project scope from current implemented behavior.

Guidance-only workflow changes keep operational decisions in their guidance owner and decision history; they need no feature limits inventory.

## Minimal navigation example

```markdown
## Maintained records

- Implementation: [Feature tasks](../maintainers/feature.md).
- Limits and constraints: [Feature limits](../limits/feature.md).
- Related contract/design: [Technical design](feature-tech-design.md).
```

Keep task checklists in the maintainer tracker and limit entries in the limits inventory. Feature prose may mention a user-visible bound and link its stable limit ID instead of duplicating a second table.

## Change together

Any change that introduces, alters, removes, or explicitly declines a limit updates the owning limits inventory and affected consumers in the same change. Assess whether it creates or closes an item in [Limits to revisit](maintainers/limits-audit.md); ordinary defaults need no audit task. Reconcile related revisitable-policy triggers, record consequential decisions in the [decision history](documentation-changelog.md), and verify all relative links and anchors with `node scripts/check-agent-guidance.mjs --all-docs`.

# Documentation decision history

Current behavior and rationale remain in their [maintained owners](README.md). History records consequential accepted decisions and bug-fix root causes—not routine task progress or every editing pass.

## Weekly decision history

Browse [weekly decision history](changelog/README.md). Create dated files under `docs/changelog/<year>/YYYY-MM-DD.md` using the Monday starting that week, only for weeks that have consequential product, architectural, or contract decisions to record.

Each weekly entry concisely states:

- what changed or was decided;
- why, including material tradeoffs and consequences;
- links to current canonical owners and relevant work IDs;
- clear distinction between accepted targets, delivered changes, and observed evidence.

## Detailed daily changelog

Browse the [detailed daily changelog](changelog/detailed/README.md). Use one `docs/changelog/detailed/YYYY-MM-DD.md` file per day with technical changes or bug fixes to record. Organize entries by topic.

Under **Bug fixes**, every bug fix must record:

1. **Symptom:** what failed or misbehaved and how it manifested.
2. **Technical fix:** how the owning code or contract changed.
3. **Root cause:** the design, assumption, or implementation decision that allowed the bug to occur.
4. **Verification and limits:** what proved the fix and any remaining gaps.

Group related repairs that share one root cause. Keep weekly entries high level and link to daily details when useful.

The [documentation system](documentation-system.md#homes-and-filing-units) owns filing and growth rules.

# Detailed daily changelog

Create one `docs/changelog/detailed/YYYY-MM-DD.md` file per day when recording technical changes or bug fixes.

Organize each day's file by topic. Include a **Bug fixes** section whenever a defect is repaired, recording:

- **Symptom:** what failed or misbehaved and how it manifested.
- **Technical fix:** how the owning code or contract changed.
- **Root cause:** the design, assumption, or implementation decision that allowed the bug to occur.
- **Verification and limits:** what proved the fix and any remaining gaps.

Group related repairs that share one root cause. See [Documentation decision history](../../documentation-changelog.md).

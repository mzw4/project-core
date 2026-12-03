# Project glossary

Use consistent, expected terminology across conversation, documentation, designs, UI copy, and code. An accidental synonym sounds like a separate concept. Every entry here links to the owning specification or code that defines its behavior; for current implementation status, always check the linked source.

Search all glossary files from the repository root with `rg -in 'term' docs/glossary`.

## Core terminology convention

- **UI label vs. code identifier:** use the exact visible label when giving user-facing directions and quote exact identifiers in backticks when describing code (for example, the user opens **Settings → API Keys**; the API field is `access_tokens`).
- **One row per distinct meaning:** qualify overloaded words rather than blurring them (for example **application receipt** vs. **provider receipt**, or **user-facing memory/history** vs. **process RAM**).
- **Separate related roles clearly:** keep distinct concepts separate even when one entity participates in both (for example **account** vs. **organization** vs. **workspace** vs. **session**).
- **Name what limits count:** write “up to 10 active webhooks per workspace” rather than “10 webhook slots.”

## Words that commonly need disambiguation

Customize and expand this table as your domain vocabulary grows:

| Potentially ambiguous word | Precise distinction to use |
| --- | --- |
| User / developer / owner | **End user** uses the product; **developer** directs the current engineering task; **project owner** holds policy, budget, and release authority. |
| Account / org / project / workspace | Define each scope explicitly in [product brief](../product/product-brief.md#vocabulary-and-ownership); never collapse an organization into a user account or a branch into a workspace. |
| Memory / capacity | Use **process memory (RAM)** for runtime heap/RSS; distinguish **configured allowance**, **external provider quota**, and **measured capacity** (proven under stated workload). |
| Save / sync / backup / restore | Distinguish **local draft**, **committed transaction**, **point-in-time snapshot/checkpoint**, and **full operational backup/restore**. |
| Preview / proposal / committed effect | A **preview** or **proposal** is advisory and mutates nothing; a **committed effect** passed authoritative admission and persisted durably. |
| Completed / merged / verified | **Implemented** means code exists; **merged** means integrated on target branch; **verified** requires stated evidence at a specific tier; **completed** means 100% of agreed scope, docs, review, and required checks passed. |

## Domain glossary tables

Create subject-grouped files (`docs/glossary/<subject>.md`) once the project's domain vocabulary grows beyond one concise table, and index them here.

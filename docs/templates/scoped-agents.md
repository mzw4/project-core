# [Package or subsystem name]

Copy this template to `<package-or-directory>/AGENTS.md` when a package or subsystem has meaningful local boundaries that agents need automatically when working inside that subtree. Keep it concise (advisory budget: <= 3 KiB), adjust relative link depths if placed at a different directory level, and do not repeat universal rules from root `AGENTS.md`.

## Ownership and boundaries

- **Owns:** `[concise list of responsibilities owned by this subtree]`
- **Must not own:** `[dependencies, I/O, UI, or policy forbidden in this subtree]`
- **Semantic entrypoints:** `[key module/file paths that own mutations, schemas, or public exports]`

## Local invariants

- `[Non-inferable invariant 1 — what breaks if violated and which helper/validator to use instead]`
- `[Non-inferable invariant 2 — lifecycle, concurrency, cache, or import rule]`

## Conditional routes

- For `[specific local concern]`, read `[relative link to owning contract under docs/]`.
- List only subtree-specific routes here; universal routes remain in root `AGENTS.md`.

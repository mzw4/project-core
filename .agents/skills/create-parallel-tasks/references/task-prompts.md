# Write standalone implementation prompts

Use this reference when turning selected assignments into self-contained prompts that the developer can paste into separate AI sessions. Prompts must be concrete about outcomes and references, concise rather than copying full specs, and free of invented workflow policy.

## Prepare each prompt

Read the task definition and its referenced design sections. Confirm coverage of user-facing behavior, failure cases, and integration; bolster missing details in the owning design within authorized scope. If consequential developer questions remain unanswered, follow [Resolve developer questions before dependent work](../../../../AGENTS.md#resolve-developer-questions-before-dependent-work) before finalizing dependent prompts.

Include these elements, scaled to task size:

- **Plain-language assignment:** explain what becomes possible or reliable, then cite matching task IDs (an ID alone is not an explanation).
- **Specific work:** deliverables, key decisions, constraints, and explicit exclusions in recommended execution order. Reference exact design sections instead of pasting entire specifications.
- **Ordered reading map:** repository-relative paths and exact heading anchors for designs, canonical contracts, source entrypoints, limits, and trackers, with one line explaining why each less-obvious reference matters.
- **Start readiness and genuine blockers:** place the start decision and any **Open prerequisites** directly inside every affected prompt (never only in a shared preamble).
- **Completion meaning:** concrete integrated outcomes and meaningful failure cases referencing the design's acceptance criteria and `AGENTS.md`.
- **Synchronized documentation:** exact canonical docs, limits inventories, and overlapping maintainer trackers to update on delivery.

Use repository-relative paths and verify every path and heading anchor. Check whether newly written planning files are committed on the intended starting branch; warn the developer if uncommitted planning files would be missing from fresh worktrees.

Every prompt must stand completely alone: it must not rely on an earlier prompt, the originating chat, a shared preamble, or another agent's output.

## Make Open prerequisites a start decision

The developer uses **Open prerequisites** to decide whether earlier work must be supplied before launching the prompt:

- Start every prompt with **`Start readiness: Ready`** or **`Start readiness: Wait before starting`**, followed by the concrete reason. `Ready` means 100% of the assignment can be completed from its starting base; never use “Partial start only.”
- List only required earlier work outside this batch that is unfinished or not confirmed available on the starting base. For each entry, state the task and deliverable, its current implementation/merge evidence, and what part of completion depends on it. If none qualifies, write **`Open prerequisites: None.`**
- Exclude already-available base work, resolved decisions, work this assignment implements itself, optional enhancements, and non-blocking broader qualifications.
- A dependency on another assignment in the same batch is an allocation defect—regroup or defer it before publishing prompts.

## Name a new branch in each prompt

For every edit-authorized standalone assignment, instruct the worker to **create and switch to a new branch** with a unique, change-specific descriptive name (for example `feat/<descriptive-name>` or `fix/<descriptive-name>`—matching repository branch conventions). Honor explicit developer branch instructions; omit branch creation for read-only tasks. Check existing branches and prior allocations so no branch name collides. Replace all placeholders before publishing.

The worker selects and refreshes the development base under `AGENTS.md` before creating the branch. Including a branch name does not authorize the planning agent to create branches now, nor does it grant the worker push, merge, or history-rewriting authority.

## Keep workflow with AGENTS.md

A short instruction to follow `AGENTS.md` and applicable repository guidance is sufficient. Generated prompts must **not**:

- Instruct workers to message, poll, wait for, or coordinate with sibling AI tasks, or exchange partial implementations through the developer.
- Invent test-writing mandates, coverage quotas, or blanket suites that contradict `AGENTS.md` and `.agents/rules/verification.md`.
- Grant push, merge, rebase-shared-history, or cross-task coordination authority beyond `AGENTS.md` and the requested new branch name.
- Invent spending grants, numeric budget splits, model choices, or deadlines from earlier runs (splitting tasks never multiplies a shared spending ceiling).
- Override explicit mode limits (for example turning a design-only or read-only request into implementation).
- Duplicate generic review, progress, or handoff rituals already owned by `AGENTS.md`.

## Adaptable prompt shape

Use this as a drafting template; replace all bracketed text before publishing:

```text
Implement [plain-language outcome and specific scoped work]. Follow AGENTS.md and the applicable repository guidance.

After selecting and refreshing the development base under AGENTS.md, create and switch to the new branch [exact-unique-branch-name].

Start readiness: [Ready / Wait before starting — exact evidence or prerequisite to supply first.]

Open prerequisites:
- [Earlier external work required before launch, with task ID, current status/evidence, and why completion needs it; or None.]

Scope and intended result:
- [Current problem and exact behavior to deliver, with task IDs.]
- [Key boundary, accepted decision, included integration, and explicit exclusions.]

Read these references:
- [Exact relative path#heading: what it specifies.]
- [Key source entrypoints/callers: why they matter.]
- [Owning tracker and acceptance section.]

Implementation details to preserve:
- [Consequential contracts or easily missed invariants; link full definitions.]
- [Available base interfaces and this assignment's exact boundary.]

Complete [observable integrated outcome] and the acceptance criteria in [exact reference], including [meaningful failure cases]. Verification and test selection follow AGENTS.md and .agents/rules/verification.md.

Keep documentation synchronized as this work is delivered: update [exact canonical docs and limits inventories], [owning tracker], and overlapping entries in [specific paths/IDs]. Mark only criteria whose exit requirements are actually satisfied; retain broader incomplete scope and unverified acceptance.
```

For read-only or design-only prompts, state the exact deliverable and stopping point and omit branch-creation and runtime-edit instructions.

## Final quality check

Before delivering prompts, reread every prompt as an agent with access only to the repository:

1. Verify requested count, focus, readable outcomes, verified relative paths/anchors, unique branch names, and coherent combined result.
2. Run the independent-completion check on every prompt: could this worker satisfy every criterion if no sibling agent ever starts?
3. Confirm `Open prerequisites` contains only genuine pre-launch external blockers, and remove any stale spending, test-policy, merge, or peer-coordination instructions.
4. Present one clearly labeled copyable code block per assignment, plus a concise allocation and dependency summary for the developer. Report readiness gaps plainly.

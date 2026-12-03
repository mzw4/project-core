# Parallel assignment batches

This is the sequential numbering and navigation register for parallel work allocations created with [create-parallel-tasks](../../.agents/skills/create-parallel-tasks/SKILL.md).

Batch numbers identify successive allocations (`parallel-batch-01-<descriptive-name>`, `parallel-batch-02-...`)—never priority scores, headcount, or completion order. Detailed task checklists and open acceptance remain in the linked focused trackers. A later batch number never implies earlier work is complete.

| Batch | Descriptive name | Work IDs | Allocation status | Documents |
| --- | --- | --- | --- | --- |
| `[01]` | `[descriptive-outcome-name]` | `[ID range]` | `[Not started / In progress / Completed]` | `[Tracker, specs, prompts]` |

## Rules

- Assign the next unused sequential two-digit number for every new allocation; keep the number unchanged when revising an existing batch or regenerating its prompts.
- Every assignment inside one batch must pass the [independent-completion check](../../.agents/skills/create-parallel-tasks/references/planning.md#divide-the-work-so-agents-can-act-independently): zero sibling dependencies and zero peer-to-peer communication.
- Unfinished external dependencies belong in each prompt's **Open prerequisites** (`Wait before starting`), never disguised as parallel work.

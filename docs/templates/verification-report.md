# [Feature or campaign] verification

**Revision / build:** `[Git commit hash or working diff summary]` · **Date:** `YYYY-MM-DD` · **Environment:** `[OS / runtime / DB / browser / hardware]`

## Scope

[Exact behavior changed, affected entrypoints, and what these checks can and cannot establish.]

## Results

| Claim / invariant | Check or journey | Evidence tier | Real dependencies | Substituted dependencies | Result | Notes / artifact |
| --- | --- | --- | --- | --- | --- | --- |
| `[claim]` | `[command / scenario]` | `static / unit/fixture / local integrated / native/staging / live provider / performance` | `[DB / browser / runtime]` | `[fixture / none]` | `Pass / Fail / Not run` | `[link or summary]` |

## Failure, authorization, and concurrency evidence

[Denied actions proving target existed and state remained unchanged; synchronization barriers for races; lost-response recovery; cancellation; interruption and restore; cleanup.]

## UI and visual verification (when applicable)

[Viewports, themes, keyboard and screen-reader checks, reduced motion, long/empty/error content, and screenshots or why omitted.]

## Isolation, cleanup, and cost

- **Disposable resources owned and cleaned up:** `[databases, temp dirs, processes]`
- **External paid spend (if any):** `[settled USD, outstanding commitments, or $0]`

## Remaining acceptance gaps

| Missing evidence | Why it matters | Required setup | Owning tracker / gate |
| --- | --- | --- | --- |
| `[gap]` | `[impact]` | `[prerequisites]` | `[tracker ID]` |

## Interpretation

[Plain summary of what is proven today versus what remains unqualified. Do not present historical runs as proof of the current build.]

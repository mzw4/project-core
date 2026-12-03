# Interaction, system feedback, and recovery

[UI/UX handbook](README.md) · [Essential UI/UX rules](../../.agents/rules/ui-ux.md) · [Design system](design-system.md) · [User-facing language](user-facing-language.md)

Rules about truthful states, authority, persistence classification, and recovery are binding. Specific visual timings and scrollbar preferences are editable starting defaults to customize deliberately for the product.

## Every operation has a readable state

Every asynchronous view or action needs an explicit state contract—never let an empty array `[]` ambiguously mean loading, empty, filtered-empty, unauthorized, and failed:

| State | What the end user should understand | Misleading implication to avoid |
| --- | --- | --- |
| Not yet requested | What opening or searching will do | Pretending the collection is empty |
| Loading | What is being retrieved and whether prior content stays readable | Erasing a populated view or showing fake progress |
| Truly empty | Nothing exists in the permitted scope, plus a useful next step | Suggesting Retry will create missing data |
| No matches | Items exist outside current filters; show scope and one-click filter reset | Telling the user they have no items |
| Partial / windowed | What slice was inspected and how to load or page further | Presenting one page as the complete set |
| Unavailable / unauthorized | Why the action cannot proceed, without leaking hidden facts | Unexplained disabled buttons or fake emptiness |
| Stale | Which facts may have changed and which actions await refresh | Making stale prices, counts, or statuses look final |
| Failed | What failed, whether anything changed, and a safe next step | Silently vanishing errors or lost drafts |
| Completed | The actual server-confirmed outcome | Treating request dispatch as durable success |

Place feedback beside the action that triggered it. Preserve panels, selection, scroll position, and readable content during safe refreshes; block only actions whose prerequisites are stale. Never disguise unknown or errored values as `0`.

### Loading indicators and submission guards

- **Immediate duplicate-submission guard:** prevent unsafe double-submission synchronously at click/submit time, independent of visual indicator delays.
- **Avoid visual flicker on fast operations:** prefer a shared loading-indicator owner with a brief presentation delay (starting preference: **500 ms** of continuous waiting) before showing a spinner or loading shimmer, clearing immediately on completion or failure. Keep button labels and layout dimensions stable rather than jumping widths or replacing content with a blank screen.
- **Honest waiting feedback:** drive loading state only from a real active request—never from missing or stale data. A loading animation or shimmer is cosmetic; never show fake progress percentages, fake completion, or unverified confidence scores.

## Search is a scoped read, not a side effect

Give search inputs a persistent accessible name, informative placeholder, and quiet unambiguous Clear utility. Typing or clearing a query is strictly read-only. Never let an unmatched query or incidental keypress silently mutate, delete, purchase, or activate anything.

- Show scope, active filters, and continuation clearly. Broad search runs through an authorized server endpoint—never by downloading hidden data and filtering visually in the browser.
- Debounce network calls (starting preference: **150 ms**), never local keystrokes.
- Preserve query and filter state when navigating back from a detail view. Use stable sort keys with unique tie-breakers so late results never jump focus. Reject stale query responses and invalidate obsolete selectable rows immediately when query or scope changes.

## Classify navigation, drafts, and persistence

Do not dump all state into the URL or local storage. Classify every state by visibility, lifespan, and authority:

| State | Appropriate owner | Boundary |
| --- | --- | --- |
| Shareable view, filter, or permitted resource ID | URL when meaningful navigation applies | Revalidate current permission on open; URLs grant no authority |
| Open menu, hover, drag, temporary focus | Ephemeral local interaction state | Reload must never resume a half-finished gesture |
| Unsent form text or dirty document draft | Scoped client draft owner | Never put private text or credentials in URLs, analytics, or logs; define clearing rules |
| Appearance, density, motion, accessibility settings | Account or device preference store | Independent of content snapshots and other users' settings |
| Saved records, purchases, grants, installations | Authoritative server state and receipts | Browser storage or navigation never proves durable completion |

On account, tenant, or workspace switch, immediately clear or re-scope private retained state before rendering; a stale cache key prefix alone is never an access policy.

## Notifications: match interruption to consequence

| Consequence and lifetime | Appropriate surface |
| --- | --- |
| Immediate local acknowledgement | In-place state change or quiet inline confirmation |
| Noncritical background completion | Quiet notice linking to the result (never steals focus) |
| Information needed later | Persistent history, activity feed, or inbox |
| Recoverable current-work failure | Inline error preserving user draft and offering safe retry |
| Storage failure or unresolved consequential outcome | Persistent visible status until resolved or acknowledged—never only a timed toast |
| Irreversible or unsafe action requiring explicit decision | Focused modal confirmation dialog |

Do not duplicate one event across toast, banner, modal, and feed simultaneously. Deduplicate by operation identity, not string matching. Use ARIA live regions deliberately (`polite` for normal status; `assertive` only for urgent interruptions), and never flood screen readers with rapid periodic updates.

## Settings, saving, and recovery trust contracts

- **Settings:** group by user goal, keep accessibility easy to find, distinguish device preferences from account/workspace policy, and never silently mix instant-apply toggles with staged Save/Apply forms. Distinguish **Reset section** from **Reset all**.
- **Saving is a trust contract:** distinguish `queued`, `saving`, `saved`, `failed`, and `outcome not confirmed` wherever the backend has those states. A disabled Save button is not a receipt. Keep the last confirmed save timestamp independent of an active pending save.
- **Failures preserve work:** a save failure must never destroy the user's draft or the last known-good version. Never automatically delete data or reset state as error recovery. If a confirmed server write succeeds but a follow-up UI refresh fails, keep the confirmation visible and report the refresh failure separately—never claim the confirmed write failed.

## Motion policy and interaction defaults

Specify an explicit motion policy before adding animations. Recommended default: **Follow device (`prefers-reduced-motion`)**, with explicit **Play** and **Pause** overrides when decorative motion exists. Suspend decorative animations while offscreen or in hidden tabs. Pausing decorative motion must never stop live data updates, text streaming, saving, or scrolling. Reduced motion removes displacement, rotation, and loops while preserving clear focus and state feedback.

### Editable interaction starting preferences

Customize deliberately for your product's brand and audience:

| Interaction | Starting preference | Acceptance check |
| --- | --- | --- |
| Hover, focus, selection | 120–180 ms transition on color, border, shadow, opacity (never `transition: all`); coherent focus rings on composite inputs | Consistent across buttons, inputs, tabs, rows; keyboard focus stays visible without double outlines |
| Menu, dialog, toast | 120–200 ms enter and exit transitions; keep exit lifecycle before unmount | Stable positioning, outside-click/Escape dismissal, focus return, no flash/reopen |
| Streaming output | Preserve already-visible text without re-fading; batch updates smoothly; keep text selectable and auto-follow scroll only when already at bottom | No fake typewriter delay on completed content; handles split UTF-8, reconnect, cancellation, and explicit “Jump to latest” |
| Scrollbars | Hide decorative scrollbar chrome only if keyboard, wheel, trackpad, touch, and visual overflow cues remain intact; otherwise keep subtle native scrollbars | Never use `overflow: hidden` on scrollable regions; verify portals and scrollable panes |

When diagnosing “animations do not work,” inspect OS/browser reduced-motion settings, stored preferences, ancestor `animation-play-state`, stylesheet cascade, offscreen observers, and active bundle version using computed styles and rendered frames—never rely on class-name unit tests alone.

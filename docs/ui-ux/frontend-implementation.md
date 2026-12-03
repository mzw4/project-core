# Frontend implementation and accessibility

[UI/UX handbook](README.md) · [Essential UI/UX rules](../../.agents/rules/ui-ux.md) · [Design system](design-system.md) · [Interaction and feedback](interaction-and-feedback.md)

## Reuse at the level of meaning

Organize frontend code into four clear conceptual responsibilities without inventing unnecessary frameworks:

1. **Tokens:** semantic colors, spacing, typography, radii, elevation, motion, and z-layering.
2. **Interaction primitives:** accessible buttons, inputs, comboboxes, menus, dialogs, tooltips, and collections.
3. **Domain UI components:** reusable product-specific rows, cards, panels, editors, and badges built from tokens and primitives.
4. **Connected views / features:** server queries, local draft state, mutations, and workflow orchestration.

Extract a shared component when multiple surfaces share genuine semantic meaning or an important consistency invariant; keep true one-offs local until patterns stabilize. Compose via small functions, slots/children, and focused hooks—never inheritance or mega-components controlled by dozens of unrelated boolean flags.

## Preserve semantic and visual ownership

- Primitives own interaction and ARIA semantics; domain components own visual grouping; connected features own data fetching and mutations.
- Keep `clear`, `toggle`, `close`, and `submit` buttons distinct (explicit `type="button"` on non-submit form buttons). Never nest interactive elements inside buttons, links, or listbox options.
- A visual CSS grid does not require `role="grid"`. Use semantic HTML (`<ul>`, `<table>`, `<button>`, `<a>`, `<dialog>`) unless building a full composite widget with complete arrow-key navigation.

### Wrapper composition must preserve behavior

For every wrapper component, verify that the underlying interactive DOM element receives:

1. Visible label, accessible name, description/error associations (`aria-describedby`), disabled/busy state, and correct semantic tag.
2. Merged focus and measurement refs (combining internal and caller refs cleanly).
3. Deliberately composed event handlers—never silently overwritten by naive prop-spread ordering (`{...props}`).
4. Merged class/style variants that preserve focus, selected, disabled, and forced-colors styles without leaking custom props onto DOM nodes.

## One owner per state value

Keep **server truth**, **local editable drafts**, **ephemeral interaction state**, and **derived values** strictly separate:

- Derive computed values (totals, filtered lists, labels, validity flags) during render rather than synchronizing redundant copies through effects.
- Represent mutually exclusive states with discriminated unions (`idle | loading | ready | failed`) rather than contradictory boolean combinations.
- Use stable resource IDs as list keys—never array indexes or mutable display names when items can reorder, insert, or prepend.
- **Key resets by viewing identity, not ticking revisions:** reset drafts and panels when the owning account, tenant, workspace, or selected entity actually changes—never unmount a panel or discard a draft during routine live refresh, pause, or reconnect. Check ancestor conditional rendering as well as leaf keys.
- **Keep display retention separate from action authority:** during same-owner refreshes or transient disconnects, preserve readable rows and scroll position while disabling stale actions; immediately clear or suppress protected private content on real permission, tenant, or ownership loss before an async refresh even starts.

## Effects, asynchronous work, and mutations

Use effects strictly to synchronize with external systems (subscriptions, DOM observers, timers, third-party widgets) and clean up acquired resources on unmount or dependency change. Express user mutations in explicit event handlers, never as accidental side effects of selection effects.

- **Fence every async result:** key reads by query, principal/tenant scope, and relevant revision; abort superseded requests where supported and ignore stale completions before any state update, cache write, focus move, or global notice executes.
- **Single-flight reads and bounded polling:** schedule the next poll only after the prior read settles (or guard with single-flight deduplication) so slow responses never pile up overlapping requests. Stop optional polling when panels are hidden or unauthorized; refresh cleanly when shown again.
- **Protect consequential mutations synchronously:** reject duplicate clicks synchronously before allocating or replacing an idempotency/recovery key. Retain the submitted request identity separately from the editable draft so subsequent draft edits cannot overwrite recovery tracking for an in-flight operation.
- **Adopt write confirmations cleanly:** notify affected read caches immediately upon authoritative write confirmation; never let a failed follow-up detail read erase confirmed write success or block invalidation of other open views.

## CSS layout without hacks

- Let parent containers own spacing (`gap`) and alignment via Grid/Flex; avoid fragile negative margins.
- Give shrinking flex/grid children `min-inline-size: 0` and wrap long unspaced strings cleanly so text never clips or overflows horizontally.
- Scope CSS `:has()` rules around conditionally hidden slots with `:not([hidden])` because `:has()` matches elements inside `[hidden]` subtrees.
- When spacing or styling looks wrong, inspect computed styles and winning selectors in DevTools rather than stacking specificity overrides or escalating `z-index`.
- Ensure portals inherit active theme tokens, focus scope, and dismissal layering cleanly. Do not nest competing scroll containers for the same reading task.

## Localization and realistic content

Use logical CSS properties (`inline-size`, `margin-inline`, `padding-block`) where practical, keep canonical IDs and raw numbers separate from formatted display strings, and never parse locale-formatted display text back into numbers or IDs. Verify realistic edge cases: long unbreakable identifiers, duplicate names, empty fields, pluralization, right-to-left text, and IME composition input.

## Accessibility is a behavior contract

Target WCAG 2.2 AA baselines as concrete behavior checks—never assume compliance from a component library import:

- **Contrast:** at least 4.5:1 for normal text and 3:1 for large text and meaningful UI graphics/focus indicators (preserve system forced-colors).
- **Target size:** at least 24×24 CSS px minimum interactive target (44×44 px recommended on touch).
- **Zoom and reflow:** remain usable at 200% text enlargement and 320 CSS px viewport width without horizontal scrolling of prose/forms; never disable browser pinch-zoom.
- **Keyboard and focus:** full keyboard operability, visible focus indicators, non-drag alternatives for drag-and-drop, true modal focus containment and focus restoration on close, and sensible focus recovery if a state change removes or disables the currently focused control.
- **Reachable disabled explanations:** native `disabled` controls cannot receive keyboard focus; explain why an important action is disabled in visible adjacent text or via accessible `aria-disabled` with an actual activation guard.

## Frontend performance

- Keep high-frequency pointer, scroll, or animation work out of full-tree component rerenders.
- Initialize mount-only state lazily (for example using lazy state initializers such as `useState(() => compute())`) rather than evaluating expensive arguments on every render; keep external-store snapshot getters pure, cached, and synchronous (no blocking storage reads or JSON parsing during render).
- Virtualize large collections only when measured rendering warrants it, preserving keyboard reachability, focus, and scroll position without substituting client-only filtering for server search.
- Defer heavy offscreen detail (such as thousands of tooltip bodies or rich editors) until opened.
- Measure actual input-to-visible-feedback latency, frame pacing, and memory on representative devices before blanket memoization.

# UI/UX rules for every frontend task

For UI/UX design, implementation, or review, and frontend code changes including new files and client state or storage helpers, read this short rule once per task, then only matching chapters below. Reuse current loaded context. Backend work that affects neither user-facing text nor a UI contract does not trigger the handbook; neither does an incidental prose mention of a UI framework. Guidance is never authorization to implement unapproved features.

## Essential rules

1. **Design the user's decision.** Identify the actor, task, target object, scope, and next action. Show what is needed to choose safely; defer optional explanation, never relevant costs, blockers, errors, or irreversible consequences. Do not expose internal fields merely because they exist in the data model.
2. **Choose one coherent interaction pattern.** Use an editable combobox for typing into a selected-value field, or a button-opened searchable picker for a separate selection task. Never nest an input inside a button or an interactive control inside a listbox option. Keep search query, active option, selected value, and committed side effects distinct.
3. **Reuse semantic owners.** Inspect existing design-system and shared UI components before building new ones. The same object, action, or concept reached from different surfaces uses the same inspection, action, and explanation owners. Compose components and hooks rather than inheritance, a second UI framework, or a universal mega-component full of unrelated flags. Wrappers must preserve labels, refs, focus, and event handlers; naive prop spreading can overwrite behavior.
4. **Fit real content, not one screenshot.** Use parent-owned Grid/Flex layout, shared semantic tokens, and explicit overflow ownership. Reserve space for utilities, errors, and focus indicators. Preserve selected objects, unsaved drafts, and reading position across resizes and refreshes. Check long content, narrow and short viewports, and enlarged text; clipping and escalating `z-index` values are not layout repairs.
5. **Respect accepted design and interaction contracts.** Read relevant sections of the [design system](../../docs/ui-ux/design-system.md) and [interaction contract](../../docs/ui-ux/interaction-and-feedback.md). Do not invent a new theme or silently alter accepted interaction patterns.
6. **Make controls understandable.** Use clear action verbs and reserve icon-only controls for recognizable utilities with accessible names. Use quiet semantic styling for clear/close utilities rather than accidental primary styling. Preserve visible focus and system high-contrast colors. Disabled native HTML controls cannot receive focus: important disabled reasons require a reachable explanation, not a hover-only tooltip.
7. **Protect input and attention.** Inside a modal scope, the active child popup or control handles interaction before its parent or background surface. Escape closes one active layer at a time. Dismissing a picker must not trigger background clicks; dragging must not trigger clicks. Text editing must not fire global keyboard shortcuts; IME composition confirmation must not submit forms. Preserve explicit-send behavior, drafts, and scroll position.
8. **Accessibility is behavior.** Use native HTML or proven accessible primitives correctly: labels, keyboard navigation, visible focus, non-drag alternatives, and true modal focus containment and restoration. Tooltips supplement essential instructions; they never replace them. Never infer accessibility from a library import, pixel dimension, or static screenshot.
9. **Show truthful, recoverable states.** Distinguish not-yet-requested, loading, truly empty, filtered-empty, partial/windowed, unavailable/unauthorized, stale, failed, and completed. Same-owner refresh and reconnect preserve readable content, layout, selection, and scroll while disabling stale commands; real permission or ownership loss immediately clears protected facts. Never replace a populated view with a full-screen loader. Reject stale async results. Preserve dirty drafts and show real receipts for consequential writes. Unknown is never zero. Apply immediate duplicate-submission guards independently of visual loading delays.
10. **Preserve authority and privacy.** Search, hover, comparison, and inspection use permitted server projections only. Proposal, approval, and execution are distinct. Classify persistence deliberately: shareable navigation may belong in the URL; private drafts, hidden facts, and credentials never do. Convenience never authorizes new storage, permissions, or spending.
11. **Verify the changed task.** Exercise ordinary, empty, error, cancellation, and keyboard flows with rendered inspection when available, and check other callers of shared components. Follow [Verification](verification.md) and report unrun browser or assistive-technology checks honestly.

For any visible or spoken wording, read [User-facing language](user-facing-language.md) before creating, changing, or reviewing text in any layer.

## Read only the matching chapter

Match the work being planned, implemented, or reviewed. Do not preload every chapter.

| Task | Required relevant chapter |
| --- | --- |
| Semantic tokens, themes, component ownership, navigation, iconography | [Design system](../../docs/ui-ux/design-system.md) |
| Motion policy, focus/menu/dialog/toast interactions, loading states, search, notifications, settings, save/recovery UI | [Interaction and feedback](../../docs/ui-ux/interaction-and-feedback.md) |
| Visible or spoken copy, labels, errors, warnings, notifications, generated text | [User-facing language](../../docs/ui-ux/user-facing-language.md) |
| Component composition, state ownership, effects/async fencing, CSS layout, localization, WCAG 2.2 accessibility, frontend performance | [Frontend implementation](../../docs/ui-ux/frontend-implementation.md) |

The [UI/UX handbook index](../../docs/ui-ux/README.md) explains authority levels (rules versus editable preferences).

# Design system

[UI/UX handbook](README.md) · [Essential UI/UX rules](../../.agents/rules/ui-ux.md) · [Interaction and feedback](interaction-and-feedback.md)

**Status:** Adaptable starting preferences, not a fixed brand. Select colors, typography, density, and visual character deliberately for each project and record choices in [Project decisions](#project-decisions).

## Intent and vocabulary

Define before broad UI work: target audience, desired character, density, tone, visual references, explicitly liked details, rejected directions, and meaningful exceptions. Prefer concrete observations over vague adjectives such as “modern” or “polished.” A reference list never endorses copying a competitor's entire palette or metaphor.

Prefer sentence-case labels and headings unless brand guidelines deliberately dictate otherwise. Reserve monospace for code, file paths, identifiers, and comparable technical values. Keep UI copy direct and concrete under [User-facing language](user-facing-language.md).

## Semantic tokens

Drive the application, portals, dialogs, editors, charts, and feedback from one shared semantic token system rather than scattering literal colors, radii, or timing values across components.

| Token family | Define before broad implementation |
| --- | --- |
| Color | Canvas, panel, elevated surface, text, muted text, border, accent, focus, success, warning, danger, selected, disabled |
| Typography | Font families, weights, scale, line heights, code font, tabular-number treatment |
| Spacing | Base scale, control padding, section gaps, content gutters, density variants |
| Geometry | Control/card/dialog radii, border widths, elevation, icon sizes |
| Layout | Content max widths, breakpoints, panel bounds, viewport offsets |
| Motion | Fast/normal/slow durations, easing curves, opacity/transform primitives, ambient motion |
| Layering | Header, dropdown, tooltip, dialog, nested menu, toast; explicit portal ownership |

Focus tokens must remain clearly visible in every theme and under system forced-colors / high-contrast modes; subtle styling must never erase keyboard focus.

## Shared component ownership

Build only the shared components needed for real current journeys (for example `Button`, `IconButton`, `Field`, `TextInput`, `Textarea`, `Select`/`Combobox`, `Menu`, `Dialog`, `Tabs`, `Tooltip`, `Toast`, `LoadingIndicator`, `EmptyState`, and data-list primitives).

Wrap proven accessible primitives with product styling instead of hand-building keyboard navigation, modal focus traps, and ARIA plumbing. Keep shared hover, focus, disabled, and transition styling in one layer; let call sites own layout placement. Model every interactive state explicitly—`default`, `hover`, `keyboard focus`, `active`, `selected`, `disabled`, `pending`, `error`, `success`—with stable dimensions so state changes never shift neighboring controls.

## Themes and user preferences

- Light, Dark, and System themes preserve the exact same information hierarchy.
- System follows the OS/browser preference; explicit selection persists at its defined scope.
- Apply initial theme tokens before first visible paint to prevent a wrong-theme flash.
- Test dialogs, dropdown portals, charts, code blocks, skeletons, empty/error states, and native form controls in every supported theme.
- Keep appearance preferences separate from motion preferences (see [Motion policy](interaction-and-feedback.md#motion-policy-and-interaction-defaults)).

## Layout, navigation, and iconography

- **Visual restraint:** build hierarchy with typography, spacing, and alignment rather than wrapping every row in a card; make the primary action clear without making every control loud.
- **Responsive navigation and panels:** use deliberate narrow-viewport navigation instead of crushing desktop layouts; enforce sensible min/max bounds and keyboard alternatives on resizable panes, and keep primary workspaces using available viewport height cleanly with explicit overflow ownership.
- **Consistent iconography:** use one coherent icon family, keep accessible labels on every icon-only control, and keep displayed identity consistent across menus, options, and selected states.

## Review surfaces

Before rolling a design system across screens, inspect a representative form, long searchable dropdown, nested menu, data list/table, confirmation/error dialog, loading state, long overflowing text, and narrow/short viewports across both themes, keyboard input, and reduced motion. Static screenshots never prove interactive quality.

## Project decisions

| Decision | Chosen value | Rationale | Exceptions |
| --- | --- | --- | --- |
| Brand and visual character | `[fill when chosen]` | `[reason]` | `[none]` |
| Token scale and density | `[fill when chosen]` | `[reason]` | `[none]` |
| Accessible component primitives | `[fill when chosen]` | `[verified fit]` | `[none]` |
| Layout and navigation defaults | `[fill when chosen]` | `[reason]` | `[none]` |
| Scrollbar presentation | `[fill when chosen]` | `[accessibility tradeoff]` | `[none]` |

# User-facing language

[UI/UX handbook](README.md) · [Required writing rule](../../.agents/rules/user-facing-language.md) · [Interaction and feedback](interaction-and-feedback.md)

This is the shared writing standard for every user-facing surface across all layers (frontend, backend error messages, notifications, emails, CLI output, templates, and AI-generated user text). Subsystem contracts determine what happened, what is permitted, and who may see it; this guide governs how to express those facts clearly.

## Core standard

**Speak to the end user. Communicate what they need to understand, decide, or do in compact, natural language that fits their situation.**

The audience is a human trying to accomplish a task—not an engineer reading an internal state dump. A message can be technically accurate and still fail this standard if the reader has to translate implementation jargon into what it means for them.

## Ten principles

1. **Start with the user's need.** Put what matters first: what this is, what happened, why an option is unavailable, what choosing it will do, or what to do next. Never display an internal field solely because the data model stores it.
2. **Use clear point of view and unambiguous references.** Use “you” and “your” naturally when addressing the signed-in user's own account or items. In multi-account, team, admin, or audit views, name whose resource is affected rather than assuming “you” is unambiguous. Avoid vague “this,” “it,” or “they” when the visible context does not make the referent obvious.
3. **Prefer familiar words over implementation jargon.** Name objects, actions, and outcomes as end users understand them—never leak database table names, enum keys, internal error codes, or raw prompt instructions into ordinary copy. Use domain vocabulary consistently once introduced, and explain specialist terms in admin or developer tools when they affect a decision.
4. **Explain consequences accurately without softening or exaggeration.** State real cost, scope, risk, and irreversibility plainly. Never soften permanent deletion or billing into vague “negative effects,” and never present an uncertain outcome as confirmed success or failure. Preserve exact distinctions: attempted vs. completed, paused vs. stopped, archived vs. deleted, one item vs. entire workspace.
5. **Keep truth and permission ahead of fluency.** Disclose only information permitted for this recipient and surface. Never invent causes, user intent, or unseen outcomes to make a sentence read smoothly. In privileged admin or inspection views, make the elevated scope explicit.
6. **Be compact without becoming cryptic.** Cut filler and repetition while preserving the subject, consequence, and next action. Short labels can be fragments; explanations use natural grammar. Brevity is measured by comprehension speed, not lowest character count. Never hide a serious risk inside an optional hover tooltip.
7. **Make labels and recovery actionable.** Label controls by what choosing them does, and settings by what they change. Keep recurring verbs distinct (`Close`, `Cancel`, `Stop`, `Remove`, `Delete` are not interchangeable). Disabled explanations name the real obstacle and a supported remedy when one exists. Error messages state what failed, whether anything changed, and a safe next step—never blame the user, leak secrets, or offer “Try again” when retrying an uncertain operation could duplicate a charge or side effect.
8. **Fit the surface, urgency, and tone.** Interface guidance is calm, direct, and respectful. Urgent warnings stay clear and explicit without panic, sarcasm, condescension, or forced cheerfulness that trivializes data loss or failure. Natural contractions are welcome when appropriate; human does not mean chatty.
9. **Use consistent names for shared concepts.** Use the exact same user-facing term for the same concept across menus, docs, notifications, and accessible names (check [Project glossary](../glossary/README.md)). Fix recurring copy bugs once at their semantic owner rather than patching one screen at a time.
10. **Write for the full reading and listening context.** Check text alongside its heading, selected object, surrounding controls, and accessible name. Avoid instructions that rely solely on color, position, or mouse gestures. Build complete parameterized message structures rather than gluing English fragments together (word order and plurals vary across locales). Ensure every control's accessible name includes its visible label (WCAG Label in Name), adding object context where needed (for example visible `Delete`, accessible `Delete Billing report`).

## Match the surface

| Surface | Communication job | Illustrative wording (only when factually true) |
| --- | --- | --- |
| Navigation / heading | Name a recognizable destination or section | “Billing”; “Team members” |
| Action button | Name the action and object when needed | “Export CSV”; “Revoke API key” |
| Setting | Describe the concrete effect of enabling/choosing it | “Require two-factor sign-in for all team members” |
| Warning / confirmation | Name exact scope and irreversible consequence | “Deleting this project permanently removes 14 files and cannot be undone.” |
| Unavailable action | Name the real obstacle and next step | “Only workspace admins can add billing methods. Ask an admin to update billing.” |
| Recoverable error | State what failed, state preserved, and safe action | “Couldn't save your changes. Your draft is still here. Try again.” |
| Uncertain outcome | Express genuine uncertainty without implying failure or success | “We couldn't confirm whether this payment went through. Check Billing before retrying.” |
| Empty vs. filtered-empty | Separate no data from active filters | “No invoices yet.” vs. “No invoices match these filters. Clear filters.” |
| Connection / pending status | Describe real active network state | “Connection lost. Reconnecting…” (only while reconnecting) |
| Accessible control name | Include visible label plus disambiguating subject | Visible: “Copy”; accessible: “Copy webhook signing secret” |

## Before and after

| Less useful wording | Clear user-facing alternative | Context that must be true |
| --- | --- | --- |
| “Mutation failed: 409 CONFLICT” | “Someone else updated this document while you were editing. Review their changes before saving.” | A revision conflict actually occurred and review is available |
| “Entity prerequisite unsatisfied.” | “Connect a payment method before activating this plan.” | Missing payment method is the actual blocker |
| “No entities returned.” | “No matching projects.” | Active search/filters returned zero results |
| “Operation canceled by system.” | “Request timed out after 30 seconds.” | A deadline expired rather than user cancellation |
| “Invalid payload schema.” | “Enter a valid email address.” | Email format validation actually failed |
| “Resource deletion succeeded.” | “Deleted `staging-eu`.” | That exact named resource was durably deleted |
| “Response generation pending.” | “Waiting for a response…” | The request is genuinely in flight |

## Authored, generated, and composed text

The same standard applies whether a human wrote the string, a template assembled it, or an AI model generated it. Keep structured semantic facts separate from rendered prose so rewording never alters underlying data, audit logs, or business logic.

For AI-generated user-facing text, prompt instructions and examples must explicitly specify:

- target audience, surface, and tone;
- exact perspective and which identifiers or names are permitted;
- factual boundaries, uncertainty rules, and disclosure limits (fluency never invents facts or overrides privacy);
- realistic natural examples and safe fallback wording when generation fails.

Preserve quoted user text verbatim—never rewrite user quotes to match system-copy conventions.

## Review the complete user experience

Before completing any user-facing wording change, check every affected surface against seven questions:

1. **Audience:** Does this help the end user understand, decide, or act?
2. **Naturalness:** Read the complete rendered sentence aloud—would a helpful colleague say this to a user, or does it sound like internal code?
3. **Perspective:** Are “you,” names, and pronouns unambiguous in this view?
4. **Truth:** Are outcomes, scope, counts, costs, timing, and uncertainty accurate and within permitted disclosure?
5. **Usefulness:** Are obstacles, consequences, and safe next steps clear, with verbs matching actual behavior?
6. **Fit:** Is it concise without dropping meaning, and readable with enlarged text and screen readers?
7. **Coverage:** Did shared templates, empty/error states, fallbacks, accessible names, and other callers receive the same fix?

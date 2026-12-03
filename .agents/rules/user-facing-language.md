# User-facing language

Before creating, changing, or reviewing text that an end user may see or hear, read the [core standard and principles](../../docs/ui-ux/user-facing-language.md#core-standard), then the matching surface guidance and [review checklist](../../docs/ui-ux/user-facing-language.md#review-the-complete-user-experience). Reuse current loaded guidance. This applies in every package and to new files, not only frontend code.

Scope includes menus, controls, tooltips, settings, status and feature explanations, warnings, errors, notifications, activity feeds, captions, help text, accessibility names and announcements, emails, CLI messages, and authored or generated templates, prompt instructions, examples, and fallbacks that produce user-facing text. Internal logs, wire/code identifiers, and developer documentation are separate audiences unless their text is also shown to end users; internal prose that merely mentions UI does not trigger this read.

Apply wording principles to the actual recipient, surface, subject, and permitted information. Treat every user-facing string as communication to a real person trying to understand, decide, or act—never as an internal technical dump.

For implementation, trace visible or spoken wording to its semantic owner and every affected consumer; follow applicable architecture, privacy, and API routes whenever their stated conditions apply. Do not fix the same wording defect independently in multiple views, or expose raw internal diagnostics or model instructions as user explanations.

For generated or composed output, apply the [generated-text contract](../../docs/ui-ux/user-facing-language.md#authored-generated-and-composed-text) to prompt instructions, examples, fallback wording, and review. Do not rewrite quoted user content to satisfy system-copy style.

Before completion, review complete rendered outputs across relevant subjects, counts, states, and accessible names. Preserve actual consequences and uncertainty. Follow [Verification](verification.md) for the changed scope; static checks do not establish runtime readability or generated-language quality.

---
name: vipekit-frontend
description: Design and build React frontends, including websites, dashboards, and task workspaces. Plan the layout, select and integrate components from Vipekit's shadcn-compatible and React catalog, and verify interaction and motion.
---

# Vipekit Frontend

Use this skill on its own to turn a plain-language brief into a visual direction, a screen layout, and a set of compatible components from the Collection snapshot. The design guidance and catalog are included in this package.

1. Identify the UI job, what the user needs to see or do, the input data or states available, and the existing stack. Ask one focused question only when the answer would change the component choice or unblock implementation. Infer visual direction from the brief and project when possible.
2. For a new screen or a substantial visual change, follow the [design workflow](references/design-decisions.md#plan-the-screen-before-selecting-components). Decide the screen's structure, content, visual roles, and mobile reading order before opening component profiles. Read [dashboard layout](references/dashboard-layout.md) for analytics and admin tools. For a small edit, inherit the nearby design system and check the affected state.
3. For a new React project with no UI foundation specified, default to React with TypeScript, Tailwind, and shadcn/ui. Use the requested framework and package manager, and preserve a compatible foundation in existing projects. Follow [shadcn/ui foundations](references/shadcn-foundations.md#choose-the-starting-point) to set up the base before installing components.
4. Translate the brief into individual UI jobs such as searching a list, choosing a mode, editing a quantity, confirming a decision, or showing a trend. Those jobs route to the [catalog index](catalog/components.md) even when the domain has no dedicated entry. Check the shortlist for behavior, access, installed dependencies, and accessibility. Read the [motion guidance](references/design-decisions.md#choose-motion-from-the-interaction) for state changes and the prominent motion review for effects that dominate the view.
5. On implementation tasks, wire suitable components into the actual flow. Reuse compatible installed primitives, and add verified catalog or shadcn/ui components where they meet a required job. If a component is Pro, incompatible, or unavailable, continue with the next suitable candidate or a simple composition for that job. On a catalog integration trial, use and exercise at least one fitting available catalog component, or state the specific blocker. Review registry files for conflicts and use verified props and theme tokens.
6. Run the [design review](references/design-decisions.md#review-the-render) and apply the relevant [interface audit checks](references/design-decisions.md#audit-the-changed-interface). Use the project's checks and a browser when available, then fix and recheck observed failures in scope. Report which components were installed and used, the reason for any fallback, and the behavior you verified. A profile read supports selection. A rendered component connected to working state demonstrates integration.

Read [shadcn/ui foundations](references/shadcn-foundations.md) when assembling a picker, combobox, data table, or integrating a registry component into a theme. Use [trial briefs](references/trial-briefs.md) to evaluate component selection and visual fit.

Read [sidebar layout](references/sidebar-layout.md) when designing, refining, or reviewing a navigation or filter sidebar, including its compact and collapsed states.

The catalog ships with this skill. Read profiles on demand for the current UI job, including when the brief needs more than one kind.

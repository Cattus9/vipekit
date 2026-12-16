---
name: vipekit-frontend
description: Design websites, dashboards, and web apps, then integrate fitting components from Vipekit's curated Collection. Use for new frontend designs and meaningful visual changes, including React UI primitives, charts, icons, interface motion, and character-based effects.
---

# Vipekit Frontend

Use this skill on its own to turn a plain-language brief into a visual direction, a screen layout, and a set of compatible components from the Collection snapshot. The design guidance and catalog are included in this package.

1. Identify the UI job, what the user needs to see or do, the input data or states available, and the existing stack. Ask one focused question only when the answer would change the component choice or unblock implementation. Infer visual direction from the brief and project when possible.
2. For a new screen or a substantial visual change, use [design decisions](references/design-decisions.md) to choose a theme and set the hierarchy, copy, grouping, and density before opening component profiles. Also use [dashboard layout](references/dashboard-layout.md) for working screens such as analytics and admin tools. For a small edit, inherit the nearby design system.
3. Reuse a suitable project component first. For new React and Tailwind projects, use shadcn/ui as the default foundation for basic controls. For a specialized job, open only the relevant kind in the [catalog index](catalog/components.md). Read the best matching profile. Open a second when it could resolve a close choice.
4. Select by job, input, platform, and accessibility. Check the component's visible traits against the intended role in the screen. Keep the default when it fits, adapt verified controls and project tokens when needed, or choose another presentation when the mismatch would require a disproportionate rewrite. Apply the [motion review](references/design-decisions.md#review-prominent-motion) to pointer-follow, 3D, scroll-linked, or continuously moving effects. Use the profile's fallback when required input is absent.
5. Use the local profile for selection and initial integration. Consult upstream only when a needed API detail is absent, the installed version differs, or you are verifying install requirements and usage terms before adding a dependency. Use the project's package manager and preserve its primitives and tokens. Review incoming registry files for conflicts.
6. Check that the finished hierarchy matches the planned task and that the component still communicates its content after styling. Use the project's checks and a browser when available. Exercise keyboard and small-screen paths and verify reduced motion. Briefly explain the component choice and any adaptation.

Read [shadcn/ui foundations](references/shadcn-foundations.md) when assembling a picker, combobox, data table, or integrating a registry component into a theme. Use [trial briefs](references/trial-briefs.md) to evaluate component selection and visual fit.

The catalog ships with this skill. Read profiles on demand for the current UI job, including when the brief needs more than one kind.

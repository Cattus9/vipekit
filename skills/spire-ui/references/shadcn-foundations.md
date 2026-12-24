# shadcn/ui foundations

## Choose the starting point

- For a clean React project with no framework specified, use Vite with TypeScript. Set up Tailwind, aliases, and shadcn/ui for that framework. Follow the matching setup for Next.js or another supported framework when the user specifies one. [Vite setup](https://ui.shadcn.com/docs/installation/vite)
- In an existing app, check the installed stack first. A request for React works with an existing Vite or Next.js project. Reuse its design system unless the brief calls for a change. Honor explicit constraints such as CSS-only or no new dependencies and choose components accordingly.
- Install only the required primitives and public registry items. Check the item's UI base, token requirements, dependencies, and usage terms before adding it. Import the reviewed component into the screen and connect it to the workflow. If one item is blocked, try a compatible public alternative for the same job and continue with the other regions.

## Confirm the project base

Inspect `components.json`, the existing component imports, and the package manager. Select the matching documentation variant (Base UI, Radix UI, or React Aria) and keep its composition, trigger API, and installed dependencies consistent. Use `shadcn info` when the project's configuration needs clarification. [Components configuration](https://ui.shadcn.com/docs/components-json) · [CLI](https://ui.shadcn.com/docs/cli)

## Assemble the full control

| Need | Composition and acceptance criteria |
| --- | --- |
| Date Picker | Use a labeled trigger displaying the current date or a placeholder, `Popover` for the overlay, and `Calendar` inside it. Wire the selected value to the form or filter and close the popover on selection when the interaction is single-date. Preserve keyboard navigation, focus return, and date constraints. Choose range or typed entry only when the brief requires it. [Date Picker](https://ui.shadcn.com/docs/components/date-picker) |
| Searchable selection | Use the official Combobox for the project's base, with a label, input, suggestion list, empty state, and selected value. Some existing projects assemble `Popover` and `Command`; inspect their implementation before introducing a second interaction model. Verify arrow keys, Enter, Escape, and what happens when there are no results. [Combobox](https://ui.shadcn.com/docs/components/combobox) |
| Data Table | Use `Table` for markup and TanStack Table for filtering, sorting, pagination, or selection when the brief needs them. Define columns, data, and an empty state. For straightforward lookup, a plain table may suffice. Match the guide to the installed TanStack version. [Data Table](https://ui.shadcn.com/docs/components/data-table) |

## Integrate theme tokens

1. Read where the project defines its CSS variables and whether `tailwind.cssVariables` is enabled. Preserve its theme selector, such as `.dark` or `[data-theme="dark"]`, and its existing color format.
2. Use paired semantic roles for surfaces and text, including `background/foreground`, `card/card-foreground`, and `popover/popover-foreground`. Use roles like `primary`, `muted-foreground`, `border`, `input`, and `ring` through their Tailwind classes. With Tailwind v4, check how the CSS variables are exposed through `@theme inline`.
3. Inspect third-party registry items and their registry dependencies before adding them. Merge only the required tokens or map equivalent roles to the local theme. Check overlays in both themes, especially if they render through a portal, and verify visible focus.

[Theming](https://ui.shadcn.com/docs/theming) · [Registry item schema](https://ui.shadcn.com/docs/registry/registry-item-json)

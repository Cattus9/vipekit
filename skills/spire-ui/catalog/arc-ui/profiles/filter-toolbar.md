# Filter toolbar

ID `arc-ui:filter-toolbar` · Tables · Free

**Search terms.** data, filter, react filter toolbar, filter chips, add filter menu, faceted filters, filter bar, removable chips, table filters.

**Use case from Arc docs**

> Faceted filtering above tables and lists, with removable chips.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/filter-toolbar.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

Use for several independent facets above a record list. Use a Select for one short status filter. Show active chips close to the affected table and preserve the Clear control across breakpoints. Arc morphs the Add filter trigger into the menu and moves neighboring chips as filters change. Keep the table stable while the toolbar changes and distinguish a pending query from a completed empty result. Check each filter against the displayed data, then verify keyboard removal, focus return, and the stacked mobile toolbar.

## Documented props

### FilterToolbar

| Prop | Type | Default |
| --- | --- | --- |
| `filters` (required) | `{ id: string; label: string; value?: string }[]` | – |
| `onRemove` (required) | `(id: string) => void` | – |
| `onClearAll` | `() => void` | – |
| `addFilter` | `{ fields: FilterField[]; onAdd: (filter: FilterChip, field: FilterField) => void; label?: string; align?: "start" \| "end" }` | – |
| `children` | `ReactNode` | – |
| `label` | `string` | `"Active filters"` |

### FilterMenu

| Prop | Type | Default |
| --- | --- | --- |
| `fields` (required) | `{ id: string; label: string; icon?: ReactNode; options: (string \| { value: string; label?: string; hint?: string \| number; icon?: ReactNode })[] }[]` | – |
| `onSelect` (required) | `(filter: FilterChip, field: FilterField) => void` | – |
| `active` | `FilterChip[]` | `[]` |
| `label` | `string` | `"Add filter"` |
| `align` | `"start" \| "end"` | `"end"` |

[Official preview](https://uiarc.dev/components/filter-toolbar) · [Official API, examples, and accessibility](https://uiarc.dev/components/filter-toolbar/markdown)

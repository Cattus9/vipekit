# Sortable data table

ID `arc-ui:sortable-data-table` · Tables · Free

**Search terms.** data, table, react data table, sortable table, table with row selection, animated table sort, responsive table, checkbox table.

**Use case from Arc docs**

> Tabular records people sort and select, such as projects, invoices, or users.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/sortable-data-table.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

- **Use.** Compare flat, structured records by exact values. Enable `selectable` when users can act on a selection. Use a plain table when sorting is unnecessary or a Tree Table when users need to expand real parent-child rows.
- **Style.** Put the record identity first, align comparable numbers, and give the active sort or selected rows a distinct readable state. Keep ordinary row actions quiet. Below 620 px, Arc folds rows and shows a scrolling strip of sort controls. Check that the deciding field and row action remain visible and understandable in that layout.
- **Motion.** The sort indicator flips and rows move to their new positions. The selection count also animates. Stable `rowKey` values preserve identity through a re-sort. Reduced motion reorders immediately. Keep sorting as the main movement and avoid repeating a row entrance animation on top of it.
- **Compose.** Place filters above the table and expose the active scope and Clear action. For row menus, add a non-sortable action column through the column's `render` function. Use the table's built-in sorting when the rows provided are the dataset to be sorted. It sorts client-side and is not virtualized. When users expect sorting across server-paginated records, make the server the sort authority and use a table that exposes controlled sorting.

## Documented props

### SortableDataTable

| Prop | Type | Default |
| --- | --- | --- |
| `rows` (required) | `T[]` | – |
| `columns` (required) | `{ key: string; label: string; sortable?: boolean; render?: (value: unknown, row: T) => ReactNode; numeric?: boolean; width?: number \| string }[]` | – |
| `rowKey` (required) | `keyof T \| ((row: T) => string)` | – |
| `caption` | `string` | `"Data table"` |
| `emptyMessage` | `string` | `"No rows to show"` |
| `defaultSort` | `{ key: string; direction: "asc" \| "desc" }` | – |
| `onSortChange` | `(sort: SortState) => void` | – |
| `selectable` | `boolean` | `false` |
| `selectedKeys` | `string[]` | – |
| `defaultSelectedKeys` | `string[]` | – |
| `onSelectionChange` | `(keys: string[]) => void` | – |
| `itemName` | `{ one: string; other: string }` | `{ one: "row", other: "rows" }` |

[Official preview](https://uiarc.dev/components/sortable-data-table) · [Official API, examples, and accessibility](https://uiarc.dev/components/sortable-data-table/markdown)

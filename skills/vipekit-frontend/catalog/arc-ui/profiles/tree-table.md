# Tree table

ID `arc-ui:tree-table` · Tables · Free

**Search terms.** data, new, react tree table, treegrid, nested table rows, expandable table, hierarchical data table, tri-state checkbox tree, lazy load tree rows, file tree table.

**Use case from Arc docs**

> File or folder listings with size, owner, and modified columns.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/tree-table.json`.

**Packages.** motion, lucide-react, @radix-ui/react-checkbox.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [checkbox.json](https://uiarc.dev/r/checkbox.json).

## Visual and motion fit

Use when hierarchy changes how people navigate the records, such as folders with their own files and metadata. Let indentation, the expanded control, and the first column carry the hierarchy. Arc animates expansion height and its chevron, and reduced motion removes the stagger and spring. Keep a stable identity column when secondary columns hide. For large trees, use the documented child-loading API and verify expansion, selection, and keyboard movement with partially loaded branches.

## Documented props

### TreeTable

| Prop | Type | Default |
| --- | --- | --- |
| `rows` (required) | `TreeTableRow<T>[]` | – |
| `columns` (required) | `TreeTableColumn<T>[]` | – |
| `label` (required) | `string` | – |
| `expanded` | `string[]` | – |
| `defaultExpanded` | `string[]` | `[]` |
| `onExpandedChange` | `(ids: string[]) => void` | – |
| `selectable` | `boolean` | `false` |
| `selected` | `string[]` | – |
| `defaultSelected` | `string[]` | `[]` |
| `onSelectedChange` | `(ids: string[]) => void` | – |
| `sort` | `TreeTableSort \| null` | – |
| `defaultSort` | `TreeTableSort \| null` | `null` |
| `onSortChange` | `(sort: TreeTableSort \| null) => void` | – |
| `loadChildren` | `(row: TreeTableRow<T>) => Promise<TreeTableRow<T>[]>` | – |
| `rowLabel` | `(data: T) => string` | – |
| `onRowActivate` | `(row: TreeTableRow<T>) => void` | – |
| `maxHeight` | `number \| string` | – |
| `emptyState` | `ReactNode` | `"Nothing to show"` |
| `className` | `string` | – |
| `ref` | `Ref<HTMLDivElement>` | – |

### collectExpandableIds

| Prop | Type | Default |
| --- | --- | --- |
| `rows` (required) | `TreeTableRow<T>[]` | – |
| `loaded` | `Record<string, TreeTableRow<T>[]>` | – |

[Official preview](https://uiarc.dev/components/tree-table) · [Official API, examples, and accessibility](https://uiarc.dev/components/tree-table/markdown)

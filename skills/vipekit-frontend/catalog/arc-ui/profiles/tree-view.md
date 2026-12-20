# Tree view

ID `arc-ui:tree-view` · Tables · Free

**Search terms.** data, navigation, react tree view, file tree, file explorer component, nested tree, folder tree, treeview keyboard navigation.

**Use case from Arc docs**

> Files, folders, and nested categories people expand and select.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/tree-view.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### TreeView

| Prop | Type | Default |
| --- | --- | --- |
| `nodes` (required) | `{ id: string; label: string; children?: TreeNode[]; icon?: ReactNode }[]` | – |
| `defaultExpandedIds` | `string[]` | `[]` |
| `expandedIds` | `string[]` | – |
| `onExpandedChange` | `(expandedIds: string[]) => void` | – |
| `onSelect` | `(node: TreeNode) => void` | – |
| `aria-label` | `string` | `"File tree"` |

[Official preview](https://uiarc.dev/components/tree-view) · [Official API, examples, and accessibility](https://uiarc.dev/components/tree-view/markdown)

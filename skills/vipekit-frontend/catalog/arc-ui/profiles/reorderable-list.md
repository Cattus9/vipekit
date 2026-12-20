# Reorderable list

ID `arc-ui:reorderable-list` · Tables · Free

**Search terms.** data, interaction, react reorderable list, drag and drop list, sortable list, drag to reorder, keyboard reorder, framer motion reorder.

**Use case from Arc docs**

> Short user-ordered lists such as priorities or a playlist.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/reorderable-list.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ReorderableList

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `{ id: string; title: string; detail?: string }[]` | – |
| `onReorder` (required) | `(items: ReorderableItem[]) => void` | – |
| `label` | `string` | `"Reorder items"` |

[Official preview](https://uiarc.dev/components/reorderable-list) · [Official API, examples, and accessibility](https://uiarc.dev/components/reorderable-list/markdown)

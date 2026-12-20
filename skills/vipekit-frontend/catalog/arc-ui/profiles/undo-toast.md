# Undo toast

ID `arc-ui:undo-toast` · Messages · Pro

**Search terms.** feedback, toast, undo, new, snackbar, archive, delete, trash, inbox, list, remove, restore, countdown, cmd z, ctrl z, optimistic, batch, gmail undo.

**Use case from Arc docs**

> An inbox, notification list, task list or file list where archiving or deleting should be one click…

**Licensed registry.** `@uiarc-pro/undo-toast` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### UndoToast

| Prop | Type | Default |
| --- | --- | --- |
| `getKey` (required) | `(item: T) => string` | – |
| `renderItem` (required) | `(item: T, ctx: UndoRowContext) => ReactNode` | – |
| `label` (required) | `string` | – |
| `items` | `readonly T[]` | – |
| `defaultItems` | `readonly T[]` | – |
| `onItemsChange` | `(items: T[]) => void` | – |
| `actions` | `Record<string, UndoAction>` | `archive and delete` |
| `noun` | `readonly [string, string]` | `["item", "items"]` |
| `duration` | `number` | `6000` |
| `onRemove` | `(entries: UndoEntry<T>[]) => void` | – |
| `onUndo` | `(entries: UndoEntry<T>[]) => void \| Promise<unknown>` | – |
| `onCommit` | `(entries: UndoEntry<T>[]) => void \| Promise<unknown>` | – |
| `undoShortcut` | `boolean` | `true` |
| `pauseOnHover` | `boolean` | `true` |
| `empty` | `ReactNode` | – |
| `toastPlacement` | `"container" \| "viewport"` | `"container"` |
| `ref` | `Ref<UndoToastHandle>` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

### UndoToastRow

| Prop | Type | Default |
| --- | --- | --- |
| `title` (required) | `ReactNode` | – |
| `leading` | `ReactNode` | – |
| `description` | `ReactNode` | – |
| `meta` | `ReactNode` | – |
| `actions` | `ReactNode` | – |
| `shortcuts` | `Record<string, () => void>` | – |
| `label` | `string` | – |
| `unread` | `boolean` | – |
| `className` | `string` | – |

### UndoToastRowAction

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `icon` (required) | `ReactNode` | – |
| `onClick` (required) | `() => void` | – |

[Official preview](https://uiarc.dev/components/undo-toast) · [Official API, examples, and accessibility](https://uiarc.dev/components/undo-toast/markdown)

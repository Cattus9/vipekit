# Swipe actions

ID `arc-ui:swipe-actions` · Gestures · Free

**Search terms.** swipe, gesture, list, react swipe actions, swipe to delete, swipe to archive, ios swipe row, swipeable list item, mobile list actions, swipe gesture list.

**Use case from Arc docs**

> Touch-first triage lists such as mail, notifications, or tasks.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/swipe-actions.json`.

**Packages.** @radix-ui/react-dropdown-menu, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### SwipeActions

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `children` (required) | `ReactNode` | – |
| `className` | `string` | – |

### SwipeActionsRow

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `leading` | `SwipeAction[]` | `[]` |
| `trailing` | `SwipeAction[]` | `[]` |
| `fullSwipe` | `boolean` | `true` |
| `children` (required) | `ReactNode` | – |
| `className` | `string` | – |

### SwipeAction

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `icon` (required) | `ReactNode` | – |
| `onSelect` (required) | `() => void` | – |
| `tone` | `"neutral" \| "accent" \| "danger"` | `"neutral"` |
| `keepRow` | `boolean` | – |

[Official preview](https://uiarc.dev/components/swipe-actions) · [Official API, examples, and accessibility](https://uiarc.dev/components/swipe-actions/markdown)

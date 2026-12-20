# Confirm morph

ID `arc-ui:confirm-morph` · Buttons · Free

**Search terms.** actions, new, react confirm button, inline confirmation, delete confirmation button, confirm delete without modal, undo button, two step button, destructive action button.

**Use case from Arc docs**

> Deleting a selection in a table or file list, right where the button sits.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/confirm-morph.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ConfirmMorph

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `ReactNode` | – |
| `icon` | `ReactNode` | – |
| `prompt` | `ReactNode` | – |
| `confirmLabel` | `string` | `"Delete"` |
| `cancelLabel` | `string` | `"Cancel"` |
| `pendingLabel` | `string` | `"Deleting"` |
| `doneLabel` | `string` | `"Deleted"` |
| `errorLabel` | `string` | `"Couldn’t finish"` |
| `retryLabel` | `string` | `"Retry"` |
| `undoLabel` | `string` | `"Undo"` |
| `undoingLabel` | `string` | `"Restoring"` |
| `tone` | `"danger" \| "neutral"` | `"danger"` |
| `confirmMode` | `"press" \| "hold" \| "countdown"` | `"press"` |
| `holdDuration` | `number` | `1000` |
| `countdown` | `number` | `3` |
| `countdownLabel` | `string` | – |
| `onConfirm` | `() => void \| Promise<unknown>` | – |
| `onUndo` | `() => void \| Promise<unknown>` | – |
| `onCancel` | `() => void` | – |
| `state` | `"idle" \| "confirming" \| "pending" \| "done" \| "error"` | – |
| `defaultState` | `"idle" \| "confirming" \| "pending" \| "done" \| "error"` | `"idle"` |
| `onStateChange` | `(state: ConfirmMorphState) => void` | – |
| `confirmTimeout` | `number` | `6000` |
| `resultTimeout` | `number` | `5000` |
| `cancelOnOutsidePress` | `boolean` | `true` |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |
| `ref` | `Ref<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/confirm-morph) · [Official API, examples, and accessibility](https://uiarc.dev/components/confirm-morph/markdown)

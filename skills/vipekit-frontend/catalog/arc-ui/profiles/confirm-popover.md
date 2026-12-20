# Confirm popover

ID `arc-ui:confirm-popover` · Overlays · Pro

**Search terms.** overlay, confirm, motion, new, confirmation, popover, delete, destructive, danger zone, are you sure, type to confirm, progress, inline confirm, morph, revoke, remove, alertdialog.

**Use case from Arc docs**

> A danger zone in settings: delete project, transfer ownership, revoke a member.

**Licensed registry.** `@uiarc-pro/confirm-popover` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### ConfirmPopover

| Prop | Type | Default |
| --- | --- | --- |
| `children` (required) | `ReactNode` | – |
| `title` (required) | `ReactNode` | – |
| `description` | `ReactNode` | – |
| `icon` | `ReactNode` | – |
| `confirmText` | `string` | – |
| `confirmLabel` | `string` | `"Delete"` |
| `cancelLabel` | `string` | `"Cancel"` |
| `pendingLabel` | `string` | `"Deleting"` |
| `successLabel` | `string` | `"Deleted"` |
| `errorTitle` | `ReactNode` | `"That didn't work"` |
| `retryLabel` | `string` | `"Try again"` |
| `tone` | `"danger" \| "neutral"` | `"danger"` |
| `onConfirm` | `(ctx: ConfirmPopoverContext) => void \| Promise<unknown>` | – |
| `onCancel` | `() => void` | – |
| `onDone` | `() => void` | – |
| `onError` | `(error: unknown) => void` | – |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `onPhaseChange` | `(phase: ConfirmPopoverPhase) => void` | – |
| `align` | `"start" \| "center" \| "end"` | `"start"` |
| `side` | `"bottom" \| "top" \| "auto"` | `"auto"` |
| `width` | `number` | `320` |
| `resultDuration` | `number` | `1600` |
| `disabled` | `boolean` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/confirm-popover) · [Official API, examples, and accessibility](https://uiarc.dev/components/confirm-popover/markdown)

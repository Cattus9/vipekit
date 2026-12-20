# Toast stack

ID `arc-ui:toast-stack` · Messages · Free

**Search terms.** toast, notification, sonner, react toast stack, toast notifications, sonner alternative, stacked toasts, notification queue, promise toast, undo toast.

**Use case from Arc docs**

> App-wide notifications for async results, errors, and undo.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/toast-stack.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ToastStackProvider

| Prop | Type | Default |
| --- | --- | --- |
| `children` (required) | `ReactNode` | – |
| `duration` | `number` | `5000` |
| `limit` | `number` | `12` |

### ToastStack

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | `"Notifications"` |
| `position` | `"bottom-right" \| "bottom-center" \| "bottom-left"` | `"bottom-right"` |
| `contained` | `boolean` | `false` |
| `visibleToasts` | `number` | `3` |
| `hotkey` | `boolean` | `true` |
| `className` | `string` | – |

### useToastStack

| Prop | Type | Default |
| --- | --- | --- |
| `toast` | `(options: ToastOptions) => string` | – |
| `update` | `(id: string, patch: Partial<Omit<ToastOptions, "id">>) => void` | – |
| `dismiss` | `(id?: string) => void` | – |
| `count` | `number` | – |

[Official preview](https://uiarc.dev/components/toast-stack) · [Official API, examples, and accessibility](https://uiarc.dev/components/toast-stack/markdown)

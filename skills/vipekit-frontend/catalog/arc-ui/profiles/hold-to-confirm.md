# Hold to confirm

ID `arc-ui:hold-to-confirm` · Gestures · Free

**Search terms.** hold, long press, confirm, react hold to confirm, press and hold button, long press delete, hold to delete, destructive action button, confirm without dialog.

**Use case from Arc docs**

> Destructive actions like delete or revoke where the consequence is already visible on screen.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/hold-to-confirm.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### HoldToConfirm

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `onConfirm` (required) | `() => void` | – |
| `confirmedLabel` | `string` | `"Done"` |
| `duration` | `number` | `1200` |
| `icon` | `ReactNode` | `<Trash2 />` |
| `tone` | `"danger" \| "neutral"` | `"danger"` |
| `confirmed` | `boolean` | – |
| `onHoldChange` | `(holding: boolean) => void` | – |
| `...props` | `ButtonHTMLAttributes<HTMLButtonElement>` | – |

[Official preview](https://uiarc.dev/components/hold-to-confirm) · [Official API, examples, and accessibility](https://uiarc.dev/components/hold-to-confirm/markdown)

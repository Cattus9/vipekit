# Alert

ID `arc-ui:alert` · Messages · Free

**Search terms.** status, message, react alert, alert banner, inline notification, warning message, animated alert, dismissible alert, callout.

**Use case from Arc docs**

> Persistent, in-flow messages about a page or form, such as an expiring card.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/alert.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Alert

| Prop | Type | Default |
| --- | --- | --- |
| `title` (required) | `string` | – |
| `tone` | `"info" \| "success" \| "warning" \| "danger"` | `"info"` |
| `children` | `ReactNode` | – |
| `open` | `boolean` | – |
| `onDismiss` | `() => void` | – |
| `...props` | `HTMLAttributes<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/alert) · [Official API, examples, and accessibility](https://uiarc.dev/components/alert/markdown)

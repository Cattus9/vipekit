# Action swap

ID `arc-ui:action-swap` · Buttons · Free

**Search terms.** action, motion, react toggle button, follow button, state cycling button, action swap, morphing button, send button animation, async toggle button.

**Use case from Arc docs**

> One control that cycles through related states, like Follow and Following or Send and Sent.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/action-swap.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ActionSwap

| Prop | Type | Default |
| --- | --- | --- |
| `states` (required) | `ActionSwapState[]` | – |
| `value` | `string` | – |
| `defaultValue` | `string` | – |
| `onValueChange` | `(value: string, state: ActionSwapState) => void` | – |
| `onAction` | `(next: ActionSwapState, current: ActionSwapState) => void \| PromiseLike<unknown>` | – |
| `failureLabel` | `string` | `"Try again"` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `...props` | `ButtonHTMLAttributes<HTMLButtonElement>` | – |

### ActionSwapState

| Prop | Type | Default |
| --- | --- | --- |
| `id` (required) | `string` | – |
| `label` (required) | `string` | – |
| `icon` | `ReactNode` | – |
| `tone` | `"neutral" \| "accent" \| "success" \| "warning" \| "quiet"` | `"neutral"` |
| `pendingLabel` | `string` | – |
| `holdFor` | `number` | – |

[Official preview](https://uiarc.dev/components/action-swap) · [Official API, examples, and accessibility](https://uiarc.dev/components/action-swap/markdown)

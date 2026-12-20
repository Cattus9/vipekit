# Card stack

ID `arc-ui:card-stack` · Media · Free

**Search terms.** gesture, motion, triage, react card stack, swipe cards, tinder swipe, swipeable card deck, card triage, swipe left right.

**Use case from Arc docs**

> One-by-one triage such as shortlisting, review queues, or onboarding picks.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/card-stack.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### CardStack

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `T[]` | – |
| `getKey` (required) | `(item: T) => string` | – |
| `getLabel` (required) | `(item: T) => string` | – |
| `renderCard` (required) | `(item: T) => ReactNode` | – |
| `onDecide` | `(item: T, decision: "left" \| "right") => void` | – |
| `onUndo` | `(item: T, decision: "left" \| "right") => void` | – |
| `onReset` | `() => void` | – |
| `labels` | `{ left: string; right: string }` | `{ left: "Pass", right: "Keep" }` |
| `outcomes` | `{ left: string; right: string }` | – |
| `label` | `string` | `"Cards"` |
| `renderEmpty` | `(reset: () => void) => ReactNode` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/card-stack) · [Official API, examples, and accessibility](https://uiarc.dev/components/card-stack/markdown)

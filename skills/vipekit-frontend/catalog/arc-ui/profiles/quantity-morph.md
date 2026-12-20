# Quantity morph

ID `arc-ui:quantity-morph` · Special inputs · Pro

**Search terms.** input, commerce, motion, new, quantity, stepper, add to cart, add button, counter, increment, decrement, plus minus, remove, cart, menu, spinbutton, morph.

**Use case from Arc docs**

> Menus, grocery and takeaway lists, and quick add rows where most items are added once and some…

**Licensed registry.** `@uiarc-pro/quantity-morph` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### QuantityMorph

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `number` | – |
| `defaultValue` | `number` | `0` |
| `onValueChange` | `(value: number) => void` | – |
| `min` | `number` | `1` |
| `max` | `number` | `10` |
| `step` | `number` | `1` |
| `removable` | `boolean` | `true` |
| `name` | `string` | – |
| `addLabel` | `string` | `"Add"` |
| `limitMessage` | `(reason: "min" \| "max", limit: number) => string` | `"Limit 10 per order" / "Minimum 2"` |
| `onRefuse` | `(reason: "min" \| "max") => void` | – |
| `size` | `"sm" \| "md"` | `"md"` |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/quantity-morph) · [Official API, examples, and accessibility](https://uiarc.dev/components/quantity-morph/markdown)

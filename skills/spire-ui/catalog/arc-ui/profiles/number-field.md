# Number field

ID `arc-ui:number-field` · Special inputs · Free

**Search terms.** field, numeric, react number input, number field, stepper input, quantity selector, numeric input with buttons, scrub input, odometer number input.

**Use case from Arc docs**

> Bounded quantities like seats, items, or prices where the exact number matters.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/number-field.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### NumberField

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `value` | `number` | – |
| `defaultValue` | `number` | `0` |
| `onValueChange` | `(value: number) => void` | – |
| `min` | `number` | `0` |
| `max` | `number` | `Number.MAX_SAFE_INTEGER` |
| `step` | `number` | `1` |
| `largeStep` | `number` | `step * 10` |
| `description` | `string` | – |
| `disabled` | `boolean` | – |
| `id` | `string` | – |
| `prefix` | `string \| ((value: number) => string)` | – |
| `suffix` | `string \| ((value: number) => string)` | – |
| `scrub` | `boolean` | `false` |
| `locale` | `string` | `"en-US"` |
| `formatOptions` | `{ minimumFractionDigits?: number; maximumFractionDigits?: number; useGrouping?: boolean }` | – |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `limitHint` | `boolean \| ((edge: "min" \| "max", limit: number) => string)` | `true` |

[Official preview](https://uiarc.dev/components/number-field) · [Official API, examples, and accessibility](https://uiarc.dev/components/number-field/markdown)

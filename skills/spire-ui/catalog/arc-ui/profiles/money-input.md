# Money input

ID `arc-ui:money-input` · Special inputs · Free

**Search terms.** inputs, new, react money input, currency input, amount field, price input, cents input, currency selector, formatted number input, payment amount.

**Use case from Arc docs**

> Payment, tip, transfer, or budget amounts entered by hand.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/money-input.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### MoneyInput

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `hideLabel` | `boolean` | `false` |
| `value` | `number \| null` | – |
| `defaultValue` | `number \| null` | `null` |
| `onValueChange` | `(value: number \| null, details: MoneyInputDetails) => void` | – |
| `currency` | `string` | – |
| `defaultCurrency` | `string` | `"USD"` |
| `onCurrencyChange` | `(currency: string) => void` | – |
| `currencies` | `string[]` | `["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "INR"]` |
| `min` | `number` | – |
| `max` | `number` | – |
| `quickAdd` | `number[]` | `[10, 50, 100]` |
| `step` | `number` | – |
| `locale` | `string` | `"en-US"` |
| `description` | `string` | – |
| `error` | `string` | – |
| `disabled` | `boolean` | `false` |
| `name` | `string` | – |
| `id` | `string` | – |
| `className` | `string` | – |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | – |
| `ref` | `Ref<HTMLInputElement>` | – |

[Official preview](https://uiarc.dev/components/money-input) · [Official API, examples, and accessibility](https://uiarc.dev/components/money-input/markdown)

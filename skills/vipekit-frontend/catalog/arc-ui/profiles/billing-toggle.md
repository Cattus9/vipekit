# Billing toggle

ID `arc-ui:billing-toggle` · Toggles · Free

**Search terms.** inputs, new, react billing toggle, monthly yearly switch, pricing period toggle, annual billing discount, save 20 percent badge, animated price, pricing toggle.

**Use case from Arc docs**

> The billing period switch at the top of a pricing page.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/billing-toggle.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [animated-counter.json](https://uiarc.dev/r/animated-counter.json).

## Documented props

### BillingToggle

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `string` | – |
| `onValueChange` (required) | `(value: string) => void` | – |
| `options` | `BillingToggleOption[]` | `Monthly and Yearly with a Save 20% badge` |
| `label` | `string` | `"Billing period"` |
| `size` | `"md" \| "lg"` | `"md"` |
| `className` | `string` | – |

### BillingToggleOption

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `string` | – |
| `label` (required) | `string` | – |
| `badge` | `string` | – |
| `activeBadge` | `string` | – |

### BillingPrice

| Prop | Type | Default |
| --- | --- | --- |
| `amount` (required) | `number` | – |
| `currency` | `string` | `"$"` |
| `period` | `string` | – |
| `was` | `number` | – |
| `decimals` | `number` | `0` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/billing-toggle) · [Official API, examples, and accessibility](https://uiarc.dev/components/billing-toggle/markdown)

# Radio cards

ID `arc-ui:radio-cards` · Toggles · Free

**Search terms.** inputs, new, react radio cards, selectable cards, radio card group, plan selector, shipping options, option cards, card radio buttons.

**Use case from Arc docs**

> Choices where each option needs a description, price, or estimate to decide.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/radio-cards.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### RadioCards

| Prop | Type | Default |
| --- | --- | --- |
| `options` (required) | `RadioCardOption[]` | – |
| `value` | `string \| null` | – |
| `defaultValue` | `string \| null` | `null` |
| `onValueChange` | `(value: string) => void` | – |
| `layout` | `"grid" \| "list"` | `"grid"` |
| `minColumnWidth` | `number` | `180` |
| `name` | `string` | – |
| `required` | `boolean` | – |
| `disabled` | `boolean` | `false` |
| `...props` | `HTMLAttributes<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/radio-cards) · [Official API, examples, and accessibility](https://uiarc.dev/components/radio-cards/markdown)

# Chip group

ID `arc-ui:chip-group` · Selects · Free

**Search terms.** chips, filter, toggle, react chip group, filter chips, toggle chips, tag filter, selectable chips, chip select.

**Use case from Arc docs**

> Facet filters people toggle often, like topics or categories.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/chip-group.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ChipGroup

| Prop | Type | Default |
| --- | --- | --- |
| `options` (required) | `{ value: string; label: string }[]` | – |
| `value` (required) | `string[]` | – |
| `onValueChange` (required) | `(value: string[]) => void` | – |
| `label` (required) | `string` | – |
| `multiple` | `boolean` | `true` |
| `maxVisible` | `number` | `Infinity` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/chip-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/chip-group/markdown)

# Multi-select

ID `arc-ui:multi-select` · Selects · Free

**Search terms.** field, choice, react multi select, multiselect dropdown, select multiple options, multi select chips, tag select, checkbox dropdown.

**Use case from Arc docs**

> Picking several values from a fixed list in a compact field, such as labels or assignees.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/multi-select.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### MultiSelect

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `options` (required) | `MultiSelectOption[]` | – |
| `value` | `string[]` | – |
| `defaultValue` | `string[]` | `[]` |
| `onValueChange` | `(value: string[]) => void` | – |
| `placeholder` | `string` | `"Select options"` |
| `description` | `string` | – |
| `maxVisible` | `number` | `2` |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/multi-select) · [Official API, examples, and accessibility](https://uiarc.dev/components/multi-select/markdown)

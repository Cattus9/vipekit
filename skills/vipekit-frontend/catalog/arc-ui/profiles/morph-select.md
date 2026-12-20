# Morph select

ID `arc-ui:morph-select` · Selects · Free

**Search terms.** inputs, new, react select, animated select, morphing dropdown, listbox, select with search, grouped select, custom select component, type-ahead select.

**Use case from Arc docs**

> Form fields and property panels where one value is picked from a known list.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/morph-select.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### MorphSelect

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `hideLabel` | `boolean` | `false` |
| `items` (required) | `MorphSelectItem[]` | – |
| `value` | `string \| null` | – |
| `defaultValue` | `string \| null` | `null` |
| `onValueChange` | `(value: string, option: MorphSelectOption) => void` | – |
| `placeholder` | `string` | `"Select"` |
| `searchable` | `boolean \| "auto"` | `"auto"` |
| `searchPlaceholder` | `string` | – |
| `panelWidth` | `number` | `272` |
| `maxListHeight` | `number` | `296` |
| `align` | `"start" \| "end"` | `"start"` |
| `name` | `string` | – |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/morph-select) · [Official API, examples, and accessibility](https://uiarc.dev/components/morph-select/markdown)

# Combobox

ID `arc-ui:combobox` · Selects · Free

**Search terms.** field, search, react combobox, autocomplete, searchable select, typeahead dropdown, filterable select, autocomplete input.

**Use case from Arc docs**

> Single-choice fields with long lists, such as time zones or countries.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/combobox.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Combobox

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `options` (required) | `ComboboxOption[]` | – |
| `value` | `string` | – |
| `defaultValue` | `string` | `""` |
| `onValueChange` | `(value: string) => void` | – |
| `description` | `string` | – |
| `placeholder` | `string` | `"Search or select…"` |
| `emptyMessage` | `string` | `"No matches found"` |
| `className` | `string` | – |
| `...props` | `Omit<InputHTMLAttributes<HTMLInputElement>, "value" \| "defaultValue" \| "onChange" \| "placeholder">` | – |

[Official preview](https://uiarc.dev/components/combobox) · [Official API, examples, and accessibility](https://uiarc.dev/components/combobox/markdown)

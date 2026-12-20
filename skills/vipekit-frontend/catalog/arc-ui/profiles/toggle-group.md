# Toggle group

ID `arc-ui:toggle-group` · Toggles · Free

**Search terms.** input, toggle, toolbar, new, toggle group, toggle buttons, formatting, bold italic underline, text alignment, icon buttons, pressed, multi select, button group.

**Use case from Arc docs**

> Formatting toolbars: bold, italic and underline as multiple, alignment as single.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/toggle-group.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ToggleGroup

| Prop | Type | Default |
| --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` |
| `value` | `string \| null (single) \| readonly string[] (multiple)` | – |
| `defaultValue` | `string \| null (single) \| readonly string[] (multiple)` | – |
| `onValueChange` | `(value: string) => void (single) \| (value: string[]) => void (multiple)` | – |
| `label` (required) | `string` | – |
| `size` | `"sm" \| "md"` | `"md"` |
| `disabled` | `boolean` | `false` |
| `children` (required) | `ReactNode` | – |
| `className` | `string` | – |

### ToggleGroupItem

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `string` | – |
| `label` | `string` | – |
| `disabled` | `boolean` | – |
| `children` (required) | `ReactNode` | – |

[Official preview](https://uiarc.dev/components/toggle-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/toggle-group/markdown)

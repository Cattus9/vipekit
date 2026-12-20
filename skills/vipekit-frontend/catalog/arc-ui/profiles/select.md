# Select

ID `arc-ui:select` · Selects · Free

**Search terms.** field, form, react select, dropdown select, radix select, animated select, select menu, form select field.

**Use case from Arc docs**

> A short fixed list where typing is not needed, such as region or sort order.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/select.json`.

**Packages.** @radix-ui/react-select, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

The selected label rolls in the direction of the option order. Reduced motion uses a short fade. Keep the trigger width steady and make the selected value visually distinct from the label. In a filter toolbar, let the control show the selection and update the affected results promptly. If the results animate too, keep that motion subordinate to the value change. Verify keyboard selection, menu placement, and readable selected and hovered states.

## Documented props

### Select

| Prop | Type | Default |
| --- | --- | --- |
| `label` (required) | `string` | – |
| `options` (required) | `{ value: string; label: string; disabled?: boolean }[]` | – |
| `placeholder` | `string` | `"Select an option"` |
| `description` | `string` | – |
| `id` | `string` | – |
| `className` | `string` | – |
| `...props` | `Omit<SelectPrimitive.SelectProps, "children">` | – |

[Official preview](https://uiarc.dev/components/select) · [Official API, examples, and accessibility](https://uiarc.dev/components/select/markdown)

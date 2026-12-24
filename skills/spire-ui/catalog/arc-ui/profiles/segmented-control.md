# Segmented control

ID `arc-ui:segmented-control` · Toggles · Free

**Search terms.** control, choice, react segmented control, segmented button, toggle group, ios segmented control, view switcher, sliding pill toggle.

**Use case from Arc docs**

> Two to five short view options like Day, Week, and Month.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/segmented-control.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### SegmentedControl

| Prop | Type | Default |
| --- | --- | --- |
| `options` (required) | `{ value: string; label: string; accessory?: ReactNode }[]` | – |
| `value` (required) | `string` | – |
| `onValueChange` (required) | `(value: string) => void` | – |
| `label` | `string` | – |
| `onOptionIntent` | `(value: string) => void` | – |
| `fullWidth` | `boolean` | `false` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/segmented-control) · [Official API, examples, and accessibility](https://uiarc.dev/components/segmented-control/markdown)

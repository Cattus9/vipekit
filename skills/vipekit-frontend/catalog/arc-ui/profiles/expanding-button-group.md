# Expanding button group

ID `arc-ui:expanding-button-group` · Buttons · Free

**Search terms.** action, group, toolbar, new, button group, icon buttons, expanding, reveal label, hover label, action bar, message actions, file actions, confirm in place, morph, pill.

**Use case from Arc docs**

> A compact action bar on a message, file, or card where space is tight but labels should…

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/expanding-button-group.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ExpandingButtonGroup

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `{ id: string; label: string; icon: ReactNode; onSelect?: () => void \| boolean \| Promise<void \| boolean>; doneLabel?: string; tone?: "neutral" \| "danger"; disabled?: boolean }[]` | – |
| `label` (required) | `string` | – |
| `size` | `"sm" \| "md"` | `"md"` |
| `defaultExpanded` | `string \| null` | `First enabled action` |
| `onAction` | `(id: string) => void` | – |
| `confirmDuration` | `number` | `1400` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/expanding-button-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/expanding-button-group/markdown)

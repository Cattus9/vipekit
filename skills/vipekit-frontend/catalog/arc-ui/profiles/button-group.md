# Button group

ID `arc-ui:button-group` · Buttons · Free

**Search terms.** action, group, toolbar, new, button group, joined buttons, action group, segmented buttons, button bar, attached buttons, zoom controls, more actions, dropdown, split, actions.

**Use case from Arc docs**

> A small set of related actions on the same object, shown together in a header, toolbar or…

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/button-group.json`.

**Packages.** motion, @radix-ui/react-dropdown-menu, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ButtonGroup

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `{ id: string; label: string; reserve?: string[]; icon?: ReactNode; iconOnly?: boolean; content?: ReactNode; onSelect?: () => void; href?: string; disabled?: boolean }[]` | – |
| `label` (required) | `string` | – |
| `menu` | `{ label: string; items: { id: string; label: string; icon?: ReactNode; onSelect?: () => void; href?: string; disabled?: boolean; destructive?: boolean }[] }` | – |
| `variant` | `"outline" \| "solid"` | `"outline"` |
| `size` | `"sm" \| "md"` | `"md"` |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `collapseLabels` | `boolean` | `true` |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/button-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/button-group/markdown)

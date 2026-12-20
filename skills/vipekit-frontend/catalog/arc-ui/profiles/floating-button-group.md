# Floating button group

ID `arc-ui:floating-button-group` · Buttons · Free

**Search terms.** action, group, toolbar, new, button group, floating toolbar, action bar, editor toolbar, selection toolbar, tools rail, hover highlight, shared highlight, icon buttons.

**Use case from Arc docs**

> A floating editor or canvas toolbar with undo, redo, share and present.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/floating-button-group.json`.

**Packages.** motion, lucide-react, @radix-ui/react-tooltip.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json), [tooltip.json](https://uiarc.dev/r/tooltip.json).

## Documented props

### FloatingButtonGroup

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `({ id: string; label: string; icon?: ReactNode; iconOnly?: boolean; onSelect?: () => void; disabled?: boolean; pressed?: boolean; shortcut?: string; reserveLabels?: string[] } \| { type: "separator"; id?: string })[]` | – |
| `label` (required) | `string` | – |
| `variant` | `"muted" \| "floating"` | `"muted"` |
| `size` | `"sm" \| "md"` | `"md"` |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `iconOnly` | `boolean` | `false` |
| `tooltipSide` | `"top" \| "bottom" \| "left" \| "right"` | `"top" for a row, "right" for a column` |
| `onAction` | `(id: string) => void` | – |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/floating-button-group) · [Official API, examples, and accessibility](https://uiarc.dev/components/floating-button-group/markdown)

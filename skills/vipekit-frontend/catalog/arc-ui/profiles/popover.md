# Popover

ID `arc-ui:popover` · Overlays · Free

**Search terms.** overlay, menu, react popover, radix popover, floating panel, click popover, animated popover, anchored popup.

**Use case from Arc docs**

> Click-opened panels with interactive content, like share settings or a small filter form.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/popover.json`.

**Packages.** @radix-ui/react-popover.

## Documented props

### Popover

| Prop | Type | Default |
| --- | --- | --- |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `modal` | `boolean` | `false` |

### PopoverTrigger

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof PopoverPrimitive.Trigger>` | – |

### PopoverContent

| Prop | Type | Default |
| --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"start"` |
| `sideOffset` | `number` | `6` |
| `collisionPadding` | `number` | `10` |
| `...props` | `ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>` | – |

### PopoverClose

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof PopoverPrimitive.Close>` | – |

[Official preview](https://uiarc.dev/components/popover) · [Official API, examples, and accessibility](https://uiarc.dev/components/popover/markdown)

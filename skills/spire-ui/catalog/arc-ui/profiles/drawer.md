# Drawer

ID `arc-ui:drawer` · Overlays · Free

**Search terms.** overlay, surface, react drawer, side panel, slide over panel, sheet component, draggable drawer, radix dialog drawer, filters drawer.

**Use case from Arc docs**

> Side panels for filters, settings, or record details that keep the page in context.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/drawer.json`.

**Packages.** @radix-ui/react-dialog, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Drawer

| Prop | Type | Default |
| --- | --- | --- |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Root>` | – |

### DrawerTrigger

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>` | – |

### DrawerContent

| Prop | Type | Default |
| --- | --- | --- |
| `title` (required) | `string` | – |
| `description` | `string` | – |
| `side` | `"left" \| "right" \| "top" \| "bottom"` | `"right"` |
| `children` (required) | `ReactNode` | – |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Content>` | – |

### DrawerClose

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Close>` | – |

[Official preview](https://uiarc.dev/components/drawer) · [Official API, examples, and accessibility](https://uiarc.dev/components/drawer/markdown)

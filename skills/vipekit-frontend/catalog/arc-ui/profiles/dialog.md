# Dialog

ID `arc-ui:dialog` · Overlays · Free

**Search terms.** modal, overlay, react dialog, animated modal, radix dialog, confirm dialog, modal window, popup dialog.

**Use case from Arc docs**

> Confirmations and decisions that must interrupt, such as Delete project.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/dialog.json`.

**Packages.** @radix-ui/react-dialog, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

The controlled dialog combines an overlay fade with a short translation and scale. Reduced motion keeps the fade. Use a surface that is visually distinct from the dimmed screen, and give the committing action the strongest contrast in the dialog. Keep the title and description stable while the dialog closes. For confirmation, move focus to Cancel on open where appropriate, then check Escape and focus return. On mobile, verify that the body can scroll and the actions remain reachable.

## Documented props

### Dialog

| Prop | Type | Default |
| --- | --- | --- |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Root>` | – |

### DialogTrigger

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>` | – |

### DialogContent

| Prop | Type | Default |
| --- | --- | --- |
| `title` (required) | `string` | – |
| `description` | `string` | – |
| `children` (required) | `ReactNode` | – |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Content>` | – |

### DialogClose

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Close>` | – |

[Official preview](https://uiarc.dev/components/dialog) · [Official API, examples, and accessibility](https://uiarc.dev/components/dialog/markdown)

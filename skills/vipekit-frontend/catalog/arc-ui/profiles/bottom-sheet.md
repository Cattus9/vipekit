# Bottom sheet

ID `arc-ui:bottom-sheet` · Overlays · Free

**Search terms.** overlay, gesture, motion, react bottom sheet, mobile bottom sheet, draggable sheet, ios sheet, snap points sheet, detents, swipe up panel.

**Use case from Arc docs**

> Mobile-first secondary tasks such as details, filters, or share options.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/bottom-sheet.json`.

**Packages.** @radix-ui/react-dialog, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### BottomSheet

| Prop | Type | Default |
| --- | --- | --- |
| `title` (required) | `string` | – |
| `children` (required) | `ReactNode` | – |
| `trigger` | `ReactNode` | – |
| `open` | `boolean` | – |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | – |
| `description` | `string` | – |
| `detents` | `number[]` | `[0.45, 0.92]` |
| `initialDetent` | `number` | `0` |
| `onDetentChange` | `(index: number) => void` | – |
| `closeLabel` | `string` | `"Close"` |
| `className` | `string` | – |

### BottomSheetClose

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof DialogPrimitive.Close>` | – |

[Official preview](https://uiarc.dev/components/bottom-sheet) · [Official API, examples, and accessibility](https://uiarc.dev/components/bottom-sheet/markdown)

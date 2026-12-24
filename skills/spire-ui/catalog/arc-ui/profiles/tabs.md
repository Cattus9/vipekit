# Tabs

ID `arc-ui:tabs` · Navigation · Free

**Search terms.** navigation, layout, react tabs, animated tabs, radix tabs, tab component, sliding tab indicator, scrollable tabs, tabs with animation.

**Use case from Arc docs**

> Peer views of the same object, such as Overview, Activity, and Settings.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/tabs.json`.

**Packages.** @radix-ui/react-tabs, motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Visual and motion fit

- **Use.** Switch between peer panels such as Overview and Activity for one project. Use a Select for a status filter that changes the rows of one table. Use links when destinations need their own navigation history or page identity.
- **Style.** Let the selected pill be the strongest state in the tab strip. Keep the strip quieter than the screen’s primary action. Keep its labels short. On narrow screens, check the built-in horizontal overflow controls and verify the focused or selected tab stays visible.
- **Motion.** Arc moves the selection pill between triggers and slides the incoming panel in the direction of selection. The panel container also animates its height. With reduced motion, selection moves instantly and panels crossfade in place. Keep the workspace header and global controls outside the moving panels so switching views leaves a stable reference.
- **Compose.** Place panel-specific filters beside the data they change. Give each panel its own loading and empty treatment when the datasets differ. For panels that fetch data on selection, consider manual activation so arrowing across tabs does not start a request for each one. Verify arrow keys, focus into the panel, and narrow-screen scroll.

## Documented props

### Tabs

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `string` | – |
| `defaultValue` | `string` | – |
| `onValueChange` | `(value: string) => void` | – |
| `...props` | `ComponentPropsWithoutRef<typeof TabsPrimitive.Root>` | – |

### TabsList

| Prop | Type | Default |
| --- | --- | --- |
| `...props` | `ComponentPropsWithoutRef<typeof TabsPrimitive.List>` | – |

### TabsTrigger

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `string` | – |
| `...props` | `ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>` | – |

### TabsContent

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `string` | – |
| `forceMount` | `true` | – |
| `...props` | `ComponentPropsWithoutRef<typeof TabsPrimitive.Content>` | – |

[Official preview](https://uiarc.dev/components/tabs) · [Official API, examples, and accessibility](https://uiarc.dev/components/tabs/markdown)

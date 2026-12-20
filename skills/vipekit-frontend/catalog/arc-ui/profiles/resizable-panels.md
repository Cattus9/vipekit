# Resizable panels

ID `arc-ui:resizable-panels` · Expand · Free

**Search terms.** split view, resizable, panes, react resizable panels, resizable sidebar, draggable divider, split pane, collapsible panel, resizable layout.

**Use case from Arc docs**

> Editor, mail, or dashboard layouts where people trade space between side-by-side panes.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/resizable-panels.json`.

**Packages.** motion, lucide-react.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ResizablePanels

| Prop | Type | Default |
| --- | --- | --- |
| `children` (required) | `ReactNode` | – |
| `label` | `string` | – |
| `onLayoutChange` | `(sizes: number[]) => void` | – |
| `className` | `string` | – |

### ResizablePanel

| Prop | Type | Default |
| --- | --- | --- |
| `id` (required) | `string` | – |
| `label` (required) | `string` | – |
| `defaultSize` (required) | `number` | – |
| `minSize` | `number` | `80` |
| `maxSize` | `number` | – |
| `collapsible` | `boolean` | – |
| `defaultCollapsed` | `boolean` | – |
| `className` | `string` | – |
| `children` | `ReactNode` | – |

[Official preview](https://uiarc.dev/components/resizable-panels) · [Official API, examples, and accessibility](https://uiarc.dev/components/resizable-panels/markdown)

# Scroll area

ID `arc-ui:scroll-area` · Expand · Free

**Search terms.** disclosure, new, react scroll area, custom scrollbar, overlay scrollbar, scroll fade edges, horizontal scroll container, scroll snap container, scrollable panel.

**Use case from Arc docs**

> Panels, sidebars, and popovers whose content can outgrow their box.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/scroll-area.json`.

## Documented props

### ScrollArea

| Prop | Type | Default |
| --- | --- | --- |
| `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` |
| `fade` | `number` | `28` |
| `scrollbars` | `"auto" \| "always"` | `"auto"` |
| `hideDelay` | `number` | `900` |
| `maxHeight` | `CSSProperties["maxHeight"]` | – |
| `snap` | `CSSProperties["scrollSnapType"]` | – |
| `label` | `string` | – |
| `wheelToHorizontal` | `boolean` | `true` |
| `viewportClassName` | `string` | – |
| `viewportStyle` | `CSSProperties` | – |
| `viewportRef` | `Ref<HTMLDivElement>` | – |
| `onScroll` | `(event: UIEvent<HTMLDivElement>) => void` | – |
| `onEdgeChange` | `(edges: ScrollAreaEdges) => void` | – |
| `...props` | `HTMLAttributes<HTMLDivElement>` | – |

[Official preview](https://uiarc.dev/components/scroll-area) · [Official API, examples, and accessibility](https://uiarc.dev/components/scroll-area/markdown)

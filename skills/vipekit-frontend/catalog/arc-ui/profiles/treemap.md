# Treemap

ID `arc-ui:treemap` · Charts · Free

**Search terms.** data, chart, new, treemap, tree map, squarified, hierarchy, part to whole, drill down, zoomable treemap.

**Use case from Arc docs**

> Many parts where the biggest ones matter and people drill for detail.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/treemap.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Treemap

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `TreemapNode` | – |
| `label` (required) | `string` | – |
| `formatValue` | `(value: number) => string` | – |
| `colorLabel` | `string` | – |
| `formatColor` | `(value: number) => string` | – |
| `colorDomain` | `[number, number]` | – |
| `focus` | `string` | – |
| `defaultFocus` | `string` | – |
| `onFocusChange` | `(id: string) => void` | – |
| `height` | `number` | `420` |
| `emptyLabel` | `string` | `"No data yet"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/treemap) · [Official API, examples, and accessibility](https://uiarc.dev/components/treemap/markdown)

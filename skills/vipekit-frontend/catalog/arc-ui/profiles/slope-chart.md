# Slope chart

ID `arc-ui:slope-chart` · Charts · Free

**Search terms.** data, chart, new, slope chart, slopegraph, before after chart, react slope chart, rank change chart, two period comparison, bump chart, animated slope chart.

**Use case from Arc docs**

> Showing which items rose, which fell, and how the order changed between two periods.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/slope-chart.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### SlopeChart

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `SlopeItem[]` | – |
| `label` (required) | `string` | – |
| `startLabel` (required) | `string` | – |
| `endLabel` (required) | `string` | – |
| `formatValue` | `(value: number) => string` | – |
| `formatChange` | `(change: number, item: SlopeItem) => string` | – |
| `height` | `number` | `44px per item` |
| `highlightKey` | `string \| null` | `null` |
| `activeKey` | `string \| null` | – |
| `onActiveChange` | `(key: string \| null) => void` | – |
| `ranks` | `boolean` | `true` |
| `emptyLabel` | `string` | `"No data"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/slope-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/slope-chart/markdown)

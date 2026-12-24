# Brush chart

ID `arc-ui:brush-chart` · Charts · Free

**Search terms.** data, chart, new, brush chart, zoomable time series, chart with overview, range selector chart, focus and context chart, stock chart brush, d3 brush react, annotated line chart.

**Use case from Arc docs**

> Product analytics with a year or more of daily data.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/brush-chart.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### BrushChart

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `{ date: Date \| number; value: number }[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `formatValue` | `(value: number) => string` | – |
| `formatTick` | `(value: number) => string` | – |
| `formatDate` | `(date: Date) => string` | – |
| `annotations` | `{ date: Date \| number; label: string; description?: string }[]` | `[]` |
| `range` | `[number, number]` | – |
| `defaultRange` | `[number, number]` | – |
| `onRangeChange` | `(range: [number, number]) => void` | – |
| `minSpan` | `number` | `7 days` |
| `height` | `number` | `240` |
| `overviewHeight` | `number` | `52` |
| `emptyLabel` | `string` | `"No data yet"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/brush-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/brush-chart/markdown)

# Line chart

ID `arc-ui:line-chart` · Charts · Free

**Search terms.** data, new, react line chart, time series chart, animated line chart, chart with crosshair, trend chart, multi series line chart, dashboard chart, accessible chart.

**Use case from Arc docs**

> Traffic, revenue, or latency over days or weeks in a dashboard card.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/line-chart.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### LineChart

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `LineChartDatum[]` | – |
| `series` (required) | `LineChartSeries[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `height` | `number` | `220` |
| `formatValue` | `(value: number, series: LineChartSeries) => string` | – |
| `formatTick` | `(value: number) => string` | `compact format` |
| `hiddenSeries` | `string[]` | – |
| `defaultHiddenSeries` | `string[]` | – |
| `onHiddenSeriesChange` | `(hidden: string[]) => void` | – |
| `onActiveChange` | `(index: number \| null, datum: LineChartDatum \| null) => void` | – |
| `loading` | `boolean` | `false` |
| `emptyLabel` | `string` | `"No data for this range"` |
| `legend` | `boolean` | – |
| `categoryLabel` | `string` | `"Date"` |
| `curve` | `"smooth" \| "linear"` | `"smooth"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/line-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/line-chart/markdown)

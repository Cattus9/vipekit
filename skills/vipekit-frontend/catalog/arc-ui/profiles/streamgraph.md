# Streamgraph

ID `arc-ui:streamgraph` · Charts · Free

**Search terms.** data, chart, new, streamgraph, stream graph react, stacked area chart, wiggle chart, theme river, stacked stream chart, layered area chart, animated streamgraph.

**Use case from Arc docs**

> Showing the changing share of topics, channels, or genres week by week.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/streamgraph.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Streamgraph

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `{ key: string; label: string; axisLabel?: string; values: Record<string, number \| undefined> }[]` | – |
| `series` (required) | `{ key: string; label: string; color?: string }[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `height` | `number` | `260` |
| `offset` | `"wiggle" \| "silhouette" \| "zero"` | `"wiggle"` |
| `formatValue` | `(value: number, series) => string` | – |
| `hiddenSeries` | `string[]` | – |
| `defaultHiddenSeries` | `string[]` | – |
| `onHiddenSeriesChange` | `(hidden: string[]) => void` | – |
| `onActiveChange` | `(index: number \| null, seriesKey: string \| null) => void` | – |
| `legend` | `boolean` | `true` |
| `directLabels` | `boolean` | `true` |
| `categoryLabel` | `string` | `"Date"` |
| `emptyLabel` | `string` | `"No data for this range"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/streamgraph) · [Official API, examples, and accessibility](https://uiarc.dev/components/streamgraph/markdown)

# Donut chart

ID `arc-ui:donut-chart` · Charts · Free

**Search terms.** data, new, react donut chart, pie chart, ring chart, share of total chart, animated donut, chart with legend, category breakdown, accessible pie chart.

**Use case from Arc docs**

> Traffic by source, spend by category, or storage by file type.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/donut-chart.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### DonutChart

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `DonutChartDatum[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `formatValue` | `(value: number) => string` | `grouped number` |
| `totalLabel` | `string` | `"Total"` |
| `size` | `number` | `208` |
| `thickness` | `number` | `24` |
| `groupBelow` | `number` | `0.04` |
| `maxSegments` | `number` | `6` |
| `otherLabel` | `string` | `"Other"` |
| `activeKey` | `string \| null` | – |
| `defaultActiveKey` | `string \| null` | `null` |
| `onActiveChange` | `(key: string \| null) => void` | – |
| `hiddenKeys` | `string[]` | – |
| `defaultHiddenKeys` | `string[]` | `[]` |
| `onHiddenKeysChange` | `(keys: string[]) => void` | – |
| `legendAction` | `"toggle" \| "select"` | `"toggle"` |
| `legend` | `boolean` | `true` |
| `emptyLabel` | `string` | `"No data yet"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/donut-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/donut-chart/markdown)

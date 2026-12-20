# Bar chart

ID `arc-ui:bar-chart` · Charts · Free

**Search terms.** chart, bar, data, react bar chart, column chart, animated bar chart, svg bar chart, scrubbable chart, daily activity chart.

**Use case from Arc docs**

> One measure across days, weeks, or months, with an average line.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/bar-chart.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### BarChart

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `{ key: string; label: string; axisLabel?: string; value: number }[]` | – |
| `label` (required) | `string` | – |
| `period` (required) | `string` | – |
| `unit` | `string` | `""` |
| `averageLabel` | `string` | `"Daily average"` |
| `valueLabel` | `string` | `"Total"` |
| `categoryLabel` | `string` | `"Day"` |
| `showAverage` | `boolean` | `true` |
| `height` | `number` | `176` |
| `formatValue` | `(value: number) => string` | – |

[Official preview](https://uiarc.dev/components/bar-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/bar-chart/markdown)

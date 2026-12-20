# Radar chart

ID `arc-ui:radar-chart` · Advanced charts · Pro

**Search terms.** data, chart, new, radar chart, spider chart, web chart, react radar chart, comparison chart, animated radar chart, profile comparison, polar chart.

**Use case from Arc docs**

> Comparing the profile of a few options across shared measures.

**Licensed registry.** `@uiarc-pro/radar-chart` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### RadarChart

| Prop | Type | Default |
| --- | --- | --- |
| `axes` (required) | `RadarAxis[]` | – |
| `series` (required) | `RadarSeries[]` | – |
| `label` (required) | `string` | – |
| `max` | `number` | `100` |
| `rings` | `number` | `4` |
| `size` | `number` | `320` |
| `formatValue` | `(value: number, axis: RadarAxis) => string` | – |
| `activeAxis` | `string \| null` | – |
| `onActiveAxisChange` | `(key: string \| null) => void` | – |
| `legend` | `boolean` | `true` |
| `emptyLabel` | `string` | `"No data"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/radar-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/radar-chart/markdown)

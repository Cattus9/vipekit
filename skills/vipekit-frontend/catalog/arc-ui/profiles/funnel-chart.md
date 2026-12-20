# Funnel chart

ID `arc-ui:funnel-chart` · Advanced charts · Pro

**Search terms.** data, chart, new, funnel chart, conversion funnel, react funnel chart, drop-off chart, checkout funnel, animated funnel, segment comparison funnel, growth funnel.

**Use case from Arc docs**

> Conversion through a fixed sequence of steps.

**Licensed registry.** `@uiarc-pro/funnel-chart` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### FunnelChart

| Prop | Type | Default |
| --- | --- | --- |
| `stages` (required) | `FunnelStage[]` | – |
| `segments` | `FunnelSegment[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `view` | `"total" \| "split" \| string` | `"total"` |
| `flow` | `boolean` | `true` |
| `orientation` | `"auto" \| "horizontal" \| "vertical"` | `"auto"` |
| `height` | `number` | `200` |
| `formatValue` | `(value: number) => string` | – |
| `activeIndex` | `number \| null` | – |
| `onActiveChange` | `(index: number \| null) => void` | – |
| `emptyLabel` | `string` | `"No data"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/funnel-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/funnel-chart/markdown)

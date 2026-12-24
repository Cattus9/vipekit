# Metric ticker

ID `arc-ui:metric-ticker` · Cards · Pro

**Search terms.** data, metric, realtime, new, ticker, kpi, metrics, live, stock ticker, marquee, strip, odometer, rolling digits, delta, sparkline, dashboard header, status, trend.

**Use case from Arc docs**

> A compact live readout of several KPIs above a dashboard, a status page or a trading view.

**Licensed registry.** `@uiarc-pro/metric-ticker` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### MetricTicker

| Prop | Type | Default |
| --- | --- | --- |
| `metrics` | `readonly TickerMetric[]` | – |
| `metrics[].format` | `Intl.NumberFormatOptions` | – |
| `metrics[].delta` | `"percent" \| "absolute"` | `"percent"` |
| `metrics[].positive` | `"up" \| "down"` | `"up"` |
| `metrics[].history` | `readonly number[]` | – |
| `metrics[].caption` | `string` | – |
| `overflow` | `"marquee" \| "scroll"` | `"marquee"` |
| `speed` | `number` | `32` |
| `flashDuration` | `number` | `1600` |
| `historyLength` | `number` | `24` |
| `locale` | `string` | `"en-US"` |
| `label` | `string` | `"Live metrics"` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/metric-ticker) · [Official API, examples, and accessibility](https://uiarc.dev/components/metric-ticker/markdown)

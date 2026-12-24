# Realtime stream

ID `arc-ui:realtime-stream` · Advanced charts · Pro

**Search terms.** data, chart, live, new, realtime chart, live chart, streaming chart, react live line chart, monitoring chart, scrolling chart, anomaly chart, 60fps chart.

**Use case from Arc docs**

> Live monitoring panels and status pages.

**Licensed registry.** `@uiarc-pro/realtime-stream` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### RealtimeStream

| Prop | Type | Default |
| --- | --- | --- |
| `points` (required) | `StreamPoint[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | `""` |
| `windowMs` | `number` | `30000` |
| `interval` | `number` | `1000` |
| `height` | `number` | `200` |
| `formatValue` | `(value: number) => string` | – |
| `formatTime` | `(t: number) => string` | `HH:MM:SS` |
| `paused` | `boolean` | – |
| `defaultPaused` | `boolean` | `false` |
| `onPausedChange` | `(paused: boolean) => void` | – |
| `pauseOnHover` | `boolean` | `true` |
| `min` | `number` | – |
| `max` | `number` | – |
| `emptyLabel` | `string` | `"Waiting for data"` |
| `ref` | `Ref<HTMLElement>` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/realtime-stream) · [Official API, examples, and accessibility](https://uiarc.dev/components/realtime-stream/markdown)

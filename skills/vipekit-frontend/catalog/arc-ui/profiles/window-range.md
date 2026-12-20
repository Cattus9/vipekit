# Window range

ID `arc-ui:window-range` · Sliders · Pro

**Search terms.** input, slider, range, chart, new, date range, time window, brush, range selector, timeline, analytics, sparkline, area chart, trimmer, scrubber, zoom window, report period, momentum, pan.

**Use case from Arc docs**

> Choosing the date range of an analytics report while seeing the shape of the data behind it.

**Licensed registry.** `@uiarc-pro/window-range` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### WindowRange

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `readonly number[]` | – |
| `value` | `[number, number]` | – |
| `defaultValue` | `[number, number]` | `the last quarter` |
| `onValueChange` | `(value: [number, number]) => void` | – |
| `onValueCommit` | `(value: [number, number]) => void` | – |
| `min` | `number` | `0` |
| `max` | `number` | `data.length - 1` |
| `step` | `number` | `1` |
| `largeStep` | `number` | `a tenth of the domain` |
| `minSpan` | `number` | `step` |
| `maxSpan` | `number` | `the whole domain` |
| `format` | `(value: number) => string` | – |
| `formatSpan` | `((span: number) => string) \| null` | – |
| `ticks` | `readonly { value: number; label: string }[]` | – |
| `label` | `string` | `"Date range"` |
| `live` | `boolean` | `false` |
| `accent` | `string` | – |
| `height` | `number` | `112` |
| `disabled` | `boolean` | `false` |
| `className` | `string` | – |
| `style` | `CSSProperties` | – |

[Official preview](https://uiarc.dev/components/window-range) · [Official API, examples, and accessibility](https://uiarc.dev/components/window-range/markdown)

# Race bar chart

ID `arc-ui:race-bar-chart` · Advanced charts · Pro

**Search terms.** data, chart, new, bar chart race, racing bars, ranking over time, animated bar chart, leaderboard, timeline, data story.

**Use case from Arc docs**

> Showing how the leaders of a ranking change across many periods.

**Licensed registry.** `@uiarc-pro/race-bar-chart` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion, lucide-react.

## Documented props

### RaceBarChart

| Prop | Type | Default |
| --- | --- | --- |
| `items` (required) | `{ id: string; label: string; group?: string }[]` | – |
| `frames` (required) | `{ period: string; values: Record<string, number> }[]` | – |
| `label` (required) | `string` | – |
| `groups` | `{ id: string; label: string }[]` | – |
| `formatValue` | `(value: number) => string` | – |
| `formatTick` | `(value: number) => string` | – |
| `bars` | `number` | `8` |
| `frame` | `number` | – |
| `defaultFrame` | `number` | `0` |
| `onFrameChange` | `(index: number) => void` | – |
| `playing` | `boolean` | – |
| `defaultPlaying` | `boolean` | `false` |
| `onPlayingChange` | `(playing: boolean) => void` | – |
| `autoPlay` | `boolean` | `true` |
| `frameDuration` | `number` | `1400` |
| `loop` | `boolean` | `false` |
| `highlight` | `string` | – |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/race-bar-chart) · [Official API, examples, and accessibility](https://uiarc.dev/components/race-bar-chart/markdown)

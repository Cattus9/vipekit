# Activity heatmap

ID `arc-ui:activity-heatmap` · Charts · Free

**Search terms.** data, chart, calendar, react activity heatmap, contribution graph, github calendar heatmap, calendar heatmap, streak chart, activity calendar.

**Use case from Arc docs**

> Daily rhythm over a long range, like contributions or workouts.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/activity-heatmap.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### ActivityHeatmap

| Prop | Type | Default |
| --- | --- | --- |
| `days` (required) | `{ date: string; count: number }[]` | – |
| `label` (required) | `string` | – |
| `period` (required) | `string` | – |
| `unit` | `{ one: string; other: string }` | `{ one: "contribution", other: "contributions" }` |
| `thresholds` | `[number, number, number]` | – |
| `weekStartsOn` | `0 \| 1` | `0` |
| `selectedDate` | `string \| null` | `null` |
| `onSelectDate` | `(date: string) => void` | – |
| `actions` | `ReactNode` | – |
| `locale` | `string` | `"en-US"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/activity-heatmap) · [Official API, examples, and accessibility](https://uiarc.dev/components/activity-heatmap/markdown)

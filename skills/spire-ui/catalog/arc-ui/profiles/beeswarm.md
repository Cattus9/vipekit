# Beeswarm

ID `arc-ui:beeswarm` · Advanced charts · Pro

**Search terms.** data, chart, new, beeswarm chart, swarm plot, dot plot react, strip plot, customer distribution chart, brushable scatter, jitter plot, animated beeswarm.

**Use case from Arc docs**

> Showing all customers, deals, or requests by one measure, with the option to split into rows.

**Licensed registry.** `@uiarc-pro/beeswarm` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### Beeswarm

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `{ id: string; label: string; category: string; values: Record<string, number>; groups?: Record<string, string> }[]` | – |
| `metrics` (required) | `{ key: string; label: string; scale?: "linear" \| "log"; format?; formatTick? }[]` | – |
| `metric` (required) | `string` | – |
| `categories` (required) | `{ key: string; label: string; color?: string }[]` | – |
| `groupBy` | `string \| null` | `null` |
| `groupOrder` | `Record<string, string[]>` | – |
| `label` (required) | `string` | – |
| `brush` | `[number, number] \| null` | – |
| `defaultBrush` | `[number, number] \| null` | `null` |
| `onBrushChange` | `(range, selected) => void` | – |
| `hiddenCategories` | `string[]` | – |
| `defaultHiddenCategories` | `string[]` | – |
| `onHiddenCategoriesChange` | `(hidden: string[]) => void` | – |
| `summarize` | `(items, brushed) => string` | – |
| `height` | `number` | `340` |
| `emptyLabel` | `string` | `"Nothing to show"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/beeswarm) · [Official API, examples, and accessibility](https://uiarc.dev/components/beeswarm/markdown)

# Sunburst

ID `arc-ui:sunburst` · Advanced charts · Pro

**Search terms.** data, chart, new, sunburst chart, zoomable sunburst, hierarchical pie chart, radial treemap, drill down chart, multi level donut, cloud cost breakdown, react sunburst.

**Use case from Arc docs**

> Drilling into where a total comes from, one level at a time.

**Licensed registry.** `@uiarc-pro/sunburst` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### Sunburst

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `SunburstNode` | – |
| `label` (required) | `string` | – |
| `formatValue` | `(value: number) => string` | – |
| `depth` | `number` | `3` |
| `size` | `number` | `340` |
| `focus` | `string` | – |
| `defaultFocus` | `string` | – |
| `onFocusChange` | `(id: string) => void` | – |
| `legend` | `boolean` | `true` |
| `emptyLabel` | `string` | `"No data yet"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/sunburst) · [Official API, examples, and accessibility](https://uiarc.dev/components/sunburst/markdown)

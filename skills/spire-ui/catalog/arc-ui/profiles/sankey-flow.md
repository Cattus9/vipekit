# Sankey flow

ID `arc-ui:sankey-flow` · Advanced charts · Pro

**Search terms.** data, chart, new, sankey diagram, sankey chart react, flow diagram, funnel flow, user journey chart, alluvial diagram, particle flow chart, conversion flow.

**Use case from Arc docs**

> Showing how a total splits and recombines across three to five stages.

**Licensed registry.** `@uiarc-pro/sankey-flow` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### SankeyFlow

| Prop | Type | Default |
| --- | --- | --- |
| `nodes` (required) | `{ id: string; label: string; column?: number }[]` | – |
| `links` (required) | `{ source: string; target: string; value: number }[]` | – |
| `label` (required) | `string` | – |
| `columns` | `string[]` | – |
| `unit` | `string` | `""` |
| `totalLabel` | `string` | `"the total"` |
| `formatValue` | `(value: number) => string` | – |
| `height` | `number` | `340` |
| `particles` | `boolean` | – |
| `defaultParticles` | `boolean` | `true` |
| `onParticlesChange` | `(on: boolean) => void` | – |
| `particleToggle` | `boolean` | `true` |
| `emptyLabel` | `string` | `"No flows yet"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/sankey-flow) · [Official API, examples, and accessibility](https://uiarc.dev/components/sankey-flow/markdown)

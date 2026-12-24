# Chord diagram

ID `arc-ui:chord-diagram` · Advanced charts · Pro

**Search terms.** data, chart, new, chord diagram, chord chart, flows, matrix, ribbons, circular, handoffs, trade flows.

**Use case from Arc docs**

> Showing who exchanges the most with whom in both directions.

**Licensed registry.** `@uiarc-pro/chord-diagram` via the [official Pro setup](https://uiarc.dev/docs/ai#pro-access).

**Packages.** motion.

## Documented props

### ChordDiagram

| Prop | Type | Default |
| --- | --- | --- |
| `groups` (required) | `{ id: string; label: string; category?: string }[]` | – |
| `matrix` (required) | `number[][]` | – |
| `label` (required) | `string` | – |
| `categories` | `{ id: string; label: string }[]` | – |
| `formatValue` | `(value: number) => string` | – |
| `size` | `number` | `380` |
| `active` | `string \| null` | – |
| `defaultActive` | `string \| null` | `null` |
| `onActiveChange` | `(id: string \| null) => void` | – |
| `legend` | `boolean` | `true` |
| `emptyLabel` | `string` | `"No flows yet"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/chord-diagram) · [Official API, examples, and accessibility](https://uiarc.dev/components/chord-diagram/markdown)

# Sparkline

ID `arc-ui:sparkline` · Charts · Free

**Search terms.** data, chart, react sparkline, mini line chart, trend line, inline chart, scrubbable chart, svg sparkline.

**Use case from Arc docs**

> A compact trend inside a card, table row, or KPI tile.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/sparkline.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Sparkline

| Prop | Type | Default |
| --- | --- | --- |
| `data` (required) | `number[]` | – |
| `label` (required) | `string` | – |
| `value` | `string` | – |
| `change` | `string` | – |
| `tone` | `"accent" \| "success" \| "warning" \| "danger"` | `"accent"` |
| `width` | `number` | `160` |
| `height` | `number` | `52` |
| `labels` | `string[]` | – |
| `formatValue` | `(value: number, index: number) => string` | – |
| `area` | `boolean` | `true` |
| `interactive` | `boolean` | `true` |

[Official preview](https://uiarc.dev/components/sparkline) · [Official API, examples, and accessibility](https://uiarc.dev/components/sparkline/markdown)

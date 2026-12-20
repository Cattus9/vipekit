# Ridgeline

ID `arc-ui:ridgeline` · Charts · Free

**Search terms.** data, chart, new, ridgeline, joy plot, joyplot, density plot, distribution, kde, quartiles.

**Use case from Arc docs**

> Seasonal or categorical distributions such as temperatures by month or response times by region.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/ridgeline.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Ridgeline

| Prop | Type | Default |
| --- | --- | --- |
| `series` (required) | `{ id: string; label: string; values: number[] }[]` | – |
| `label` (required) | `string` | – |
| `unit` | `string` | – |
| `formatValue` | `(value: number) => string` | – |
| `domain` | `[number, number]` | – |
| `overlap` | `number` | `2.4` |
| `rowHeight` | `number` | `30` |
| `bandwidth` | `number` | – |
| `tint` | `boolean` | `true` |
| `active` | `string \| null` | – |
| `defaultActive` | `string \| null` | `null` |
| `onActiveChange` | `(id: string \| null) => void` | – |
| `emptyLabel` | `string` | `"No data yet"` |
| `className` | `string` | – |

[Official preview](https://uiarc.dev/components/ridgeline) · [Official API, examples, and accessibility](https://uiarc.dev/components/ridgeline/markdown)

# Gauge

ID `arc-ui:gauge` · Charts · Free

**Search terms.** data, chart, react gauge, gauge chart, radial meter, progress ring, threshold gauge, dashboard gauge.

**Use case from Arc docs**

> One value against a known range, such as disk quota or health score.

**Public registry.** `npx shadcn@latest add https://uiarc.dev/r/gauge.json`.

**Packages.** motion.

**Registry dependencies.** [arc-motion-tokens.json](https://uiarc.dev/r/arc-motion-tokens.json).

## Documented props

### Gauge

| Prop | Type | Default |
| --- | --- | --- |
| `value` (required) | `number` | – |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `label` (required) | `string` | – |
| `detail` | `string` | – |
| `tone` | `"accent" \| "success" \| "warning" \| "danger"` | `"accent"` |
| `thresholds` | `{ from: number; tone: "accent" \| "success" \| "warning" \| "danger"; label: string }[]` | – |

[Official preview](https://uiarc.dev/components/gauge) · [Official API, examples, and accessibility](https://uiarc.dev/components/gauge/markdown)
